import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import sharp from 'sharp'

const publicDirectory = fileURLToPath(new URL('../.output/public/', import.meta.url))
const densities = [1, 1.25, 2]
const viewport = { width: 1440, height: 900 }
const minimumRatio = 0.95
const heroScreenSelector = '.hero .phone-screen'
const featureScreenSelector = '.feature-visual img'
const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml',
}
const transformFreeStyle = `
  *, *::before, *::after { transform: none !important; translate: none !important; rotate: none !important; scale: none !important; }
`
const frozenCrossFadeStyle = '.hero-screen { animation: none !important; }'

async function resolveFile(urlPath) {
  const relativePath = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '')
  const candidates = [relativePath, join(relativePath, 'index.html'), `${relativePath}.html`]
  for (const candidate of candidates) {
    const filePath = join(publicDirectory, candidate)
    const fileStat = await stat(filePath).catch(() => null)
    if (fileStat?.isFile()) return filePath
  }
  return null
}

function startStaticServer() {
  const server = createServer(async (request, response) => {
    const filePath = await resolveFile(request.url ?? '/')
    if (!filePath) {
      response.writeHead(404).end()
      return
    }
    response.writeHead(200, { 'content-type': contentTypes[extname(filePath)] ?? 'application/octet-stream' })
    response.end(await readFile(filePath))
  })
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)))
}

async function laplacianVariance(pngBuffer) {
  const { data, info } = await sharp(pngBuffer).greyscale().raw().toBuffer({ resolveWithObject: true })
  const { width, height } = info
  let sum = 0
  let sumOfSquares = 0
  let count = 0
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const index = y * width + x
      const laplacian = data[index - 1] + data[index + 1] + data[index - width] + data[index + width] - 4 * data[index]
      sum += laplacian
      sumOfSquares += laplacian * laplacian
      count++
    }
  }
  const mean = sum / count
  return sumOfSquares / count - mean * mean
}

async function centralClip(page, selector, index) {
  const box = await page.locator(selector).nth(index).evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return { x: rect.x, y: rect.y, width: rect.width, height: rect.height }
  })
  return {
    x: box.x + box.width * 0.25,
    y: box.y + box.height * 0.1,
    width: box.width * 0.5,
    height: Math.min(box.height * 0.8, viewport.height - box.y - box.height * 0.1),
  }
}

async function measure(page, selector, index) {
  const clip = await centralClip(page, selector, index)
  return laplacianVariance(await page.screenshot({ clip, scale: 'device' }))
}

async function measureAgainstReference(page, selector, index) {
  const value = await measure(page, selector, index)
  const referenceStyle = await page.addStyleTag({ content: transformFreeStyle })
  await page.waitForTimeout(100)
  const reference = await measure(page, selector, index)
  await referenceStyle.evaluate(element => element.remove())
  await page.waitForTimeout(100)
  return { value, reference }
}

async function waitForVisibleImages(page) {
  await page.waitForFunction(() => [...document.images]
    .filter((image) => {
      const rect = image.getBoundingClientRect()
      return rect.bottom > 0 && rect.top < window.innerHeight && rect.width > 0
    })
    .every(image => image.complete && image.naturalWidth > 0), null, { timeout: 15000 })
}

async function scrollFeatureIntoParallaxRange(page, index) {
  await page.locator(featureScreenSelector).nth(index).evaluate((element) => {
    const top = element.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top - window.innerHeight * 0.3, behavior: 'instant' })
  })
  await page.waitForTimeout(1000)
  await waitForVisibleImages(page)
}

async function measureDensity(browser, origin, density) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: density, reducedMotion: 'no-preference', colorScheme: 'light' })
  const page = await context.newPage()
  await page.goto(`${origin}/`, { waitUntil: 'load' })
  await page.addStyleTag({ content: frozenCrossFadeStyle })
  await waitForVisibleImages(page)
  const results = []

  results.push({ target: 'hero', scenario: 'at rest', ...await measureAgainstReference(page, heroScreenSelector, 0) })

  const hero = await page.locator('.hero').boundingBox()
  await page.mouse.move(hero.x + hero.width * 0.15, hero.y + hero.height * 0.2)
  await page.mouse.move(hero.x + hero.width * 0.9, hero.y + hero.height * 0.15, { steps: 12 })
  await page.waitForTimeout(1200)
  results.push({ target: 'hero', scenario: 'pointer over hero', ...await measureAgainstReference(page, heroScreenSelector, 0) })
  await page.mouse.move(0, viewport.height - 1)

  const featureCount = await page.locator(featureScreenSelector).count()
  for (let index = 0; index < featureCount; index++) {
    await scrollFeatureIntoParallaxRange(page, index)
    results.push({ target: `feature ${index + 1}`, scenario: 'after scroll', ...await measureAgainstReference(page, featureScreenSelector, index) })
  }

  await context.close()
  return results.map(result => ({ density, ...result, ratio: result.value / result.reference }))
}

function printResults(results) {
  const rows = results.map(result => ({
    density: `${result.density}×`,
    target: result.target,
    scenario: result.scenario,
    sharpness: result.value.toFixed(0),
    untransformed: result.reference.toFixed(0),
    ratio: `${(result.ratio * 100).toFixed(1)} %`,
    status: result.ratio >= minimumRatio ? 'ok' : 'BLURRED',
  }))
  console.table(rows)
}

async function main() {
  if (!await resolveFile('/index.html')) {
    console.error('No build found in .output/public: run `npm run generate` first.')
    process.exit(1)
  }
  const server = await startStaticServer()
  const origin = `http://127.0.0.1:${server.address().port}`
  const browser = await chromium.launch()
  try {
    const results = []
    for (const density of densities) results.push(...await measureDensity(browser, origin, density))
    printResults(results)
    const blurred = results.filter(result => result.ratio < minimumRatio)
    if (blurred.length) {
      console.error(`${blurred.length} screenshot(s) below ${minimumRatio * 100} % of their untransformed sharpness.`)
      process.exitCode = 1
    }
    else {
      console.log(`Every screenshot is at least ${minimumRatio * 100} % as sharp as without transform.`)
    }
  }
  finally {
    await browser.close()
    server.close()
  }
}

await main()
