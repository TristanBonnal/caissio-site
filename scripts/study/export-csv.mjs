// Usage: npm run study:csv -- <YYYY-MM>: writes the CSV downloads of the opening depth study
// from content/data/opening-depth-<YYYY-MM>.json into public/data/opening-depth/<YYYY-MM>/.
// Earlier editions' folders stay (publish-opening-depth-study D7).
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { studyCsvFiles } from './csv.mjs'

export const definitionsUrl = 'https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/#methods'

const month = process.argv[2]
if (!/^\d{4}-\d{2}$/.test(month ?? '')) {
  console.error('Usage: npm run study:csv -- <YYYY-MM>')
  process.exit(1)
}
const aggregates = JSON.parse(await readFile(`content/data/opening-depth-${month}.json`, 'utf8'))
const folder = join('public/data/opening-depth', month)
await mkdir(folder, { recursive: true })
for (const [name, content] of Object.entries(studyCsvFiles(aggregates, { definitionsUrl }))) {
  await writeFile(join(folder, name), content)
  console.log(join(folder, name))
}
