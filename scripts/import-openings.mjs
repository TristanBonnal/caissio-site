// Usage: npm run import:openings (CAISSIO_APP_DIR, default ../caissio), also run by
// npm run import:starters: rewrites public/tools/openings.json, the opening name finder's data
// (add-free-tools D3), from the app's opening list and app/data/starters.json.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'
import { buildOpeningData } from './opening-data.mjs'
import { definingMoves } from './starters.mjs'

const appRepo = resolve(process.env.CAISSIO_APP_DIR ?? '../caissio')
const outputFile = resolve('public/tools/openings.json')
const budgetBytes = 150 * 1024

try {
  const [openingsTsv, starterNamesTsv, starters] = await Promise.all([
    readFile(join(appRepo, 'assets/openings/openings.tsv'), 'utf8'),
    readFile(join(appRepo, 'assets/openings/starter_names.tsv'), 'utf8'),
    readFile('app/data/starters.json', 'utf8').then(JSON.parse),
  ])
  const json = JSON.stringify(buildOpeningData({ openingsTsv, starterNamesTsv, starters, definingMoves }))
  await mkdir(dirname(outputFile), { recursive: true })
  await writeFile(outputFile, `${json}\n`)
  const gzipped = gzipSync(json).length
  console.log(`${(json.length / 1024).toFixed(0)} KB, ${(gzipped / 1024).toFixed(1)} KB gzipped → ${outputFile}`)
  if (gzipped > budgetBytes) throw new Error(`openings.json is ${(gzipped / 1024).toFixed(1)} KB gzipped, over the ${budgetBytes / 1024} KB budget`)
}
catch (error) {
  console.error(error.message)
  process.exit(1)
}
