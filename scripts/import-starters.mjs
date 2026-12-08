// Usage: npm run import:starters (CAISSIO_APP_DIR, default ../caissio): rewrites
// app/data/starters.json from the app's ready-made repertoires, with the site's own
// translations for languages the app lacks (i18n/starters-<locale>.json), and their board
// diagrams in public/openings/diagrams/.
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { loadPieces, renderDiagram, renderThumbnail } from './diagram.mjs'
import { buildStarters, definingMoves, diagramDir, diagramsOf, droppedSiteKeys, readAppSources, thumbnailDir } from './starters.mjs'

const appRepo = resolve(process.env.CAISSIO_APP_DIR ?? '../caissio')
const outputFile = resolve('app/data/starters.json')
const publicDir = resolve('public')
// The hub shows thumbnails about 240 px wide: twice that for 2x screens.
const thumbnailWidth = 480
const siteTextsDir = resolve('i18n')

async function readSiteTexts() {
  const files = (await readdir(siteTextsDir)).filter(file => /^starters-[\w-]+\.json$/.test(file))
  return Object.fromEntries(await Promise.all(files.map(async file => [
    file.replace(/^starters-|\.json$/g, ''),
    JSON.parse(await readFile(join(siteTextsDir, file), 'utf8')),
  ])))
}

// Empties [folder] of its [extension] files, so a chapter the app drops leaves none behind.
async function clear(folder, extension) {
  await mkdir(folder, { recursive: true })
  for (const file of (await readdir(folder)).filter(name => name.endsWith(extension))) await rm(join(folder, file))
}

try {
  const sources = await readAppSources(appRepo)
  const siteTexts = await readSiteTexts()
  const starters = buildStarters(sources, { definingMoves, siteTexts })
  const dropped = droppedSiteKeys(sources, siteTexts)
  if (dropped.length) console.warn(`Site translations the app no longer has (remove them):\n${dropped.map(key => `  - ${key}`).join('\n')}`)
  await mkdir(dirname(outputFile), { recursive: true })
  await writeFile(outputFile, `${JSON.stringify(starters, null, 2)}\n`)
  const chapters = starters.repertoires.reduce((sum, repertoire) => sum + repertoire.chapters.length, 0)
  console.log(`${starters.repertoires.length} repertoires, ${chapters} chapters → ${outputFile}`)

  const diagramFolder = join(publicDir, diagramDir)
  await clear(diagramFolder, '.svg')
  const pieces = await loadPieces()
  const diagrams = diagramsOf(starters)
  for (const { src, ...diagram } of diagrams) {
    await writeFile(join(publicDir, src), renderDiagram({ ...diagram, pieces }))
  }
  console.log(`${diagrams.length} diagrams → ${diagramFolder}`)

  const thumbnailFolder = join(publicDir, thumbnailDir)
  await clear(thumbnailFolder, '.png')
  for (const { diagram, side } of starters.repertoires) {
    const png = await renderThumbnail({ fen: diagram.fen, flip: side === 'black', pieces, width: thumbnailWidth })
    await writeFile(join(publicDir, diagram.thumbnail), png)
  }
  console.log(`${starters.repertoires.length} thumbnails → ${thumbnailFolder}`)
}
catch (error) {
  console.error(error.message)
  process.exit(1)
}
