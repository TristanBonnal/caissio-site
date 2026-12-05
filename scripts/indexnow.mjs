// IndexNow notification of changed pages (seo spec "Search engine notification", design D7).
//   node scripts/indexnow.mjs digests                     writes .output/public/indexnow-digests.json
//   node scripts/indexnow.mjs submit <previous> <current>  sends the new and changed URLs
// A page's digest covers its title, meta description and the text of its main element, so a
// change of styles or scripts alone changes no digest. Without a previous file, every URL is sent.
import { createHash } from 'node:crypto'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { parseHead, parseSitemap } from './check-seo.mjs'

export const INDEXNOW_KEY = '86bbd02742e6d36753b3005def938ad7'
const host = 'caissio.app'
const endpoint = 'https://api.indexnow.org/indexnow'

function mainText(html) {
  const main = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1] ?? ''
  return main
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function pageDigest(html) {
  const head = html.split(/<\/head>/i)[0]
  const description = /<meta\b[^>]*\bname="description"[^>]*\bcontent="([^"]*)"/i.exec(head)?.[1] ?? ''
  const text = JSON.stringify([parseHead(html).title, description, mainText(html)])
  return createHash('sha256').update(text).digest('hex')
}

export function changedUrls(previous, current) {
  return Object.keys(current).filter(url => !previous || previous[url] !== current[url])
}

export function submission(urlList) {
  return { host, key: INDEXNOW_KEY, keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`, urlList }
}

async function writeDigests() {
  const publicDirectory = fileURLToPath(new URL('../.output/public/', import.meta.url))
  const index = await readFile(`${publicDirectory}sitemap_index.xml`, 'utf8')
  const sitemapPaths = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1].trim()).pathname)
  const urls = (await Promise.all(sitemapPaths.map(async path => parseSitemap(await readFile(publicDirectory + path.slice(1), 'utf8'))))).flat().map(entry => entry.loc)
  const digests = {}
  for (const url of urls) {
    digests[url] = pageDigest(await readFile(`${publicDirectory}${new URL(url).pathname.slice(1)}index.html`, 'utf8'))
  }
  await writeFile(`${publicDirectory}indexnow-digests.json`, `${JSON.stringify(digests, null, 1)}\n`)
  console.log(`IndexNow digests written for ${urls.length} pages.`)
}

async function submit(previousFile, currentFile) {
  const previous = await readFile(previousFile, 'utf8').then(JSON.parse).catch(() => null)
  const current = JSON.parse(await readFile(currentFile, 'utf8'))
  const urls = changedUrls(previous, current)
  if (!previous) console.log('No previous digest file: every page is submitted once.')
  if (urls.length === 0) {
    console.log('No page changed: nothing submitted to IndexNow.')
    return
  }
  console.log(`Submitting ${urls.length} URLs to IndexNow:\n${urls.map(url => `  ${url}`).join('\n')}`)
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify(submission(urls)),
  })
  console.log(`IndexNow answered HTTP ${response.status}`)
  if (response.status !== 200 && response.status !== 202) {
    console.error(await response.text())
    process.exit(1)
  }
}

if (import.meta.main) {
  const [command, ...files] = process.argv.slice(2)
  if (command === 'digests') await writeDigests()
  else if (command === 'submit' && files.length === 2) await submit(files[0], files[1])
  else {
    console.error('Usage: node scripts/indexnow.mjs digests | submit <previous.json> <current.json>')
    process.exit(2)
  }
}
