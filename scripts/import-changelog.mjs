import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'

const appRepo = resolve(process.env.CAISSIO_APP_DIR ?? '../caissio')
const outputFile = resolve('app/data/changelog.json')
const siteLocaleByAppLocale = { fr: 'fr', en: 'en', es: 'es', pt: 'pt-br' }

function parseReleases(dartSource) {
  const records = [...dartSource.matchAll(/\(\s*version:[\s\S]*?\n\s*\),/g)].map(match => match[0])
  if (records.length === 0) throw new Error('No release found in changelog.dart')
  return records.map(record => {
    const version = record.match(/version:\s*'([\d.]+)'/)?.[1]
    const dateMatch = record.match(/DateTime\((\d{4}),\s*(\d{1,2})(?:,\s*(\d{1,2}))?\)/)
    const notesKey = record.match(/l10n\.(changelog\w+)/)?.[1]
    if (!version || !dateMatch || !notesKey) throw new Error(`Unparsable release record:\n${record}`)
    const [, year, month, day = '1'] = dateMatch
    const date = `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
    return { version, date, notesKey }
  })
}

function splitPoints(text) {
  return text.split('\n').map(line => line.trim()).filter(Boolean)
}

const dartSource = await readFile(join(appRepo, 'lib/features/settings/changelog.dart'), 'utf8')
const releases = parseReleases(dartSource)

const arbByLocale = Object.fromEntries(await Promise.all(Object.entries(siteLocaleByAppLocale).map(async ([appLocale, siteLocale]) => [
  siteLocale,
  JSON.parse(await readFile(join(appRepo, `lib/core/l10n/app_${appLocale}.arb`), 'utf8')),
])))

const changelog = releases.map(({ version, date, notesKey }) => ({
  version,
  date,
  notes: Object.fromEntries(Object.entries(arbByLocale).map(([siteLocale, arb]) => {
    if (typeof arb[notesKey] !== 'string') throw new Error(`Missing "${notesKey}" in the ${siteLocale} ARB file`)
    return [siteLocale, splitPoints(arb[notesKey])]
  })),
}))

await mkdir(dirname(outputFile), { recursive: true })
await writeFile(outputFile, `${JSON.stringify(changelog, null, 2)}\n`)
console.log(`${changelog.length} versions → ${outputFile}`)
