// Usage: node scripts/study/compare-aggregates.mjs <committed.json> <rebuilt.json>
// Fails when a rebuilt aggregates file differs from the committed one anywhere but in the
// repertoire figures, so that adding them cannot move a published number (opening-study-data D2).
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const IGNORED = new Set(['repertoires'])

/** The first path where two aggregates files differ, top-level `repertoires` aside, or null. */
export function firstDifference(committed, rebuilt, path = []) {
  const isObject = value => value !== null && typeof value === 'object'
  if (!isObject(committed) || !isObject(rebuilt)) return Object.is(committed, rebuilt) ? null : path.join('.')
  if (Array.isArray(committed) !== Array.isArray(rebuilt)) return path.join('.')
  const keys = [...new Set([...Object.keys(committed), ...Object.keys(rebuilt)])]
  for (const key of keys) {
    if (path.length === 0 && IGNORED.has(key)) continue
    if (!(key in committed) || !(key in rebuilt)) return [...path, key].join('.')
    const difference = firstDifference(committed[key], rebuilt[key], [...path, key])
    if (difference !== null) return difference
  }
  return null
}

if (resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
  const [committedFile, rebuiltFile] = process.argv.slice(2)
  if (!committedFile || !rebuiltFile) {
    console.error('Usage: node scripts/study/compare-aggregates.mjs <committed.json> <rebuilt.json>')
    process.exit(1)
  }
  const [committed, rebuilt] = await Promise.all([committedFile, rebuiltFile].map(async file => JSON.parse(await readFile(file, 'utf8'))))
  const difference = firstDifference(committed, rebuilt)
  if (difference !== null) {
    console.error(`The rebuilt aggregates differ at ${difference}`)
    process.exit(1)
  }
  console.log(`Identical but for the repertoire figures (${Object.keys(rebuilt.repertoires ?? {}).length} repertoires).`)
}
