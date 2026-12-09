import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { hubIntroFaults, openingFaults } from './opening-content.mjs'
import { guideQuestionFaults, hubGuideFaults, hubOpeningPaths, hubStartFaults, hubStartLinks } from './hub-content.mjs'
import { staleComparisonWarning } from './comparison-content.mjs'
import { studyFaults } from './study-content.mjs'
import { openingFiguresFaults } from './opening-figures.mjs'
import { toolFaults, toolsCoverageFaults } from './tool-content.mjs'
import { missingKeyFaults, typographyFaults, typographyLocales } from './locale-checks.mjs'
import { siteLocaleByAppLocale } from './starters.mjs'
import { avoidedPhrases, isVoiceChecked, metaLengthFaults, articleLengthFaults, takeawaysOf, takeawaysFaults } from './voice.mjs'

const localesDir = 'i18n/locales'
const contentDir = 'content'

function flattenKeys(value, prefix = '') {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => flattenKeys(item, `${prefix}[${index}]`))
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) => flattenKeys(item, prefix ? `${prefix}.${key}` : key))
  }
  return [[prefix, value]]
}

const errors = []
// Warnings are printed without failing the check. CONTENT_CHECK_TODAY (YYYY-MM-DD) simulates the build date.
const warnings = []
const today = process.env.CONTENT_CHECK_TODAY ? new Date(`${process.env.CONTENT_CHECK_TODAY}T12:00:00Z`) : new Date()
const localeFiles = (await readdir(localesDir)).filter(file => file.endsWith('.json'))
const messagesByLocale = Object.fromEntries(await Promise.all(localeFiles.map(async file => [
  file.replace('.json', ''),
  new Map(flattenKeys(JSON.parse(await readFile(join(localesDir, file), 'utf8')))),
])))

const allKeys = new Set(Object.values(messagesByLocale).flatMap(messages => [...messages.keys()]))
errors.push(...missingKeyFaults(messagesByLocale))

for (const locale of typographyLocales) {
  for (const [key, value] of messagesByLocale[locale] ?? []) {
    if (typeof value !== 'string') continue
    for (const fault of typographyFaults(locale, value)) errors.push(`${locale}: typography in "${key}": …${fault}…`)
  }
}

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true }).catch(() => [])
  const files = await Promise.all(entries.map(entry => {
    const path = join(directory, entry.name)
    return entry.isDirectory() ? markdownFiles(path) : entry.name.endsWith('.md') ? [path] : []
  }))
  // POSIX separators: the checks below split paths on '/', also on Windows.
  return files.flat().map(file => file.replaceAll('\\', '/'))
}

for (const file of await markdownFiles(contentDir)) {
  const locale = typographyLocales.find(code => file.split('/').includes(code))
  if (!locale) continue
  const text = (await readFile(file, 'utf8')).replace(/^---[\s\S]*?---/, '').replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '').replace(/\]\([^)]*\)/g, ']').replace(/:[a-z-]+\{[^}]*\}/g, '0').replace(/\{[^}]*\}/g, '').replace(/<[^>]+>/g, '')
  for (const fault of typographyFaults(locale, text)) errors.push(`${file}: typography: …${fault}…`)
}

const avoidByLocale = JSON.parse(await readFile(join(contentDir, 'voice-avoid.json'), 'utf8'))
for (const [locale, messages] of Object.entries(messagesByLocale)) {
  const avoid = avoidByLocale[locale] ?? []
  for (const [key, value] of messages) {
    if (typeof value !== 'string' || !isVoiceChecked(key)) continue
    for (const phrase of avoidedPhrases(value, avoid)) errors.push(`${locale}: "${key}" uses "${phrase}", avoided by the voice guide`)
  }
  errors.push(...metaLengthFaults(messages).map(fault => `${locale}: ${fault}`))
}

function frontmatterField(markdown, field) {
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
  const match = frontmatter.match(new RegExp(`^${field}:\\s*(.+)$`, 'm'))
  if (!match) return ''
  const raw = match[1].trim()
  return raw.startsWith('"') ? JSON.parse(raw) : raw.replace(/^'(.*)'$/, '$1')
}

// The opening depth study of each language, whose figures the opening pages show (opening-study-data).
const openingStudyByLocale = {}
for (const file of await markdownFiles(join(contentDir, 'blog'))) {
  const locale = file.split('/').at(-2)
  const markdown = await readFile(file, 'utf8')
  const article = { title: frontmatterField(markdown, 'title'), description: frontmatterField(markdown, 'description') }
  errors.push(...articleLengthFaults(article).map(fault => `${file}: ${fault}`))
  errors.push(...takeawaysFaults(takeawaysOf(markdown)).map(fault => `${file}: ${fault}`))
  for (const phrase of avoidedPhrases(markdown, avoidByLocale[locale] ?? [])) errors.push(`${file}: uses "${phrase}", avoided by the voice guide`)
  const staleWarning = staleComparisonWarning({ file, markdown, today })
  if (staleWarning) warnings.push(staleWarning)
  const studyName = frontmatterField(markdown, 'study')
  if (studyName) {
    const study = await readFile(join(contentDir, 'data', `${studyName}.json`), 'utf8').then(JSON.parse).catch(() => null)
    if (!study) errors.push(`${file}: no aggregates file content/data/${studyName}.json`)
    else errors.push(...studyFaults({ file, markdown, study, locale }))
    if (study && frontmatterField(markdown, 'translationKey') === 'study-opening-depth') openingStudyByLocale[locale] = study
  }
}

// Opening pages and the hub introductions (add-opening-pages).
const starters = JSON.parse(await readFile('app/data/starters.json', 'utf8'))
const starterKeys = new Set(starters.repertoires.map(repertoire => repertoire.key))
for (const file of await markdownFiles(join(contentDir, 'openings'))) {
  const locale = file.split('/').at(-2)
  const markdown = await readFile(file, 'utf8')
  const page = { title: frontmatterField(markdown, 'title'), description: frontmatterField(markdown, 'description') }
  errors.push(...articleLengthFaults(page).map(fault => `${file}: ${fault}`))
  errors.push(...takeawaysFaults(takeawaysOf(markdown)).map(fault => `${file}: ${fault}`))
  errors.push(...openingFaults({ file, markdown, starters, keys: starterKeys }))
  const openingStudy = openingStudyByLocale[locale]
  if (!openingStudy) errors.push(`${file}: no opening depth study in ${locale} to take its figures from`)
  else errors.push(...openingFiguresFaults({ file, markdown, key: frontmatterField(markdown, 'key'), study: openingStudy }))
  for (const phrase of avoidedPhrases(markdown, avoidByLocale[locale] ?? [])) errors.push(`${file}: uses "${phrase}", avoided by the voice guide`)
}
for (const locale of Object.keys(messagesByLocale)) {
  const file = join(contentDir, 'pages', locale, 'openings.md')
  const markdown = await readFile(file, 'utf8').catch(() => null)
  if (markdown === null) errors.push(`${file}: missing, the openings hub has no introduction in ${locale}`)
  else errors.push(...hubIntroFaults(file, markdown))
}

// Tool pages and the tools page introduction (add-free-tools).
const toolKeys = ['quiz', 'finder', 'plan', 'elo']
const presentTools = {}
for (const file of await markdownFiles(join(contentDir, 'tools'))) {
  const locale = file.split('/').at(-2)
  const markdown = await readFile(file, 'utf8')
  ;(presentTools[locale] ??= []).push(file.split('/').at(-1).replace(/\.md$/, ''))
  errors.push(...toolFaults(file, markdown))
  for (const phrase of avoidedPhrases(markdown, avoidByLocale[locale] ?? [])) errors.push(`${file}: uses "${phrase}", avoided by the voice guide`)
}
errors.push(...toolsCoverageFaults(presentTools, Object.keys(messagesByLocale), toolKeys))
for (const locale of Object.keys(messagesByLocale)) {
  const file = join(contentDir, 'pages', locale, 'tools.md')
  const markdown = await readFile(file, 'utf8').catch(() => null)
  if (markdown === null) errors.push(`${file}: missing, the tools page has no introduction in ${locale}`)
  else for (const phrase of avoidedPhrases(markdown, avoidByLocale[locale] ?? [])) errors.push(`${file}: uses "${phrase}", avoided by the voice guide`)
}

// Where-to-start sections of the tools page and the blog listing (seo-content-boost).
for (const locale of Object.keys(messagesByLocale)) {
  for (const hub of ['tools', 'blog']) {
    const file = join(contentDir, 'pages', locale, `${hub}-start.md`)
    const markdown = await readFile(file, 'utf8').catch(() => null)
    if (markdown === null) {
      errors.push(`${file}: missing, the ${hub} page has no where-to-start section in ${locale}`)
      continue
    }
    errors.push(...hubStartFaults(file, markdown, hubStartLinks(hub, locale)))
    for (const phrase of avoidedPhrases(markdown, avoidByLocale[locale] ?? [])) errors.push(`${file}: uses "${phrase}", avoided by the voice guide`)
  }
}

// The guide at the end of each openings hub, and the learning guide's questions (seo-quick-wins).
const openingFiles = await markdownFiles(join(contentDir, 'openings'))
for (const locale of Object.keys(messagesByLocale)) {
  const file = join(contentDir, 'pages', locale, 'openings-guide.md')
  const markdown = await readFile(file, 'utf8').catch(() => null)
  if (markdown === null) {
    errors.push(`${file}: missing, the openings hub has no guide in ${locale}`)
    continue
  }
  const slugs = openingFiles.filter(path => path.split('/').at(-2) === locale).map(path => path.split('/').at(-1).replace(/.md$/, ''))
  errors.push(...hubGuideFaults(file, markdown, hubOpeningPaths(locale, slugs)))
  for (const phrase of avoidedPhrases(markdown, avoidByLocale[locale] ?? [])) errors.push(`${file}: uses "${phrase}", avoided by the voice guide`)
}
for (const file of await markdownFiles(join(contentDir, 'blog'))) {
  const markdown = await readFile(file, 'utf8')
  if (frontmatterField(markdown, 'translationKey') === 'guide-opening') errors.push(...guideQuestionFaults(file, markdown))
}

const changelogFile = process.env.CHANGELOG_FILE ?? 'app/data/changelog.json'
const changelog = JSON.parse(await readFile(changelogFile, 'utf8'))
const seenVersions = new Set()
for (const [index, release] of changelog.entries()) {
  if (seenVersions.has(release.version)) errors.push(`${changelogFile}: version ${release.version} listed twice`)
  seenVersions.add(release.version)
  const previous = changelog[index - 1]
  if (previous && previous.date < release.date) errors.push(`${changelogFile}: version ${release.version} is newer than ${previous.version} listed above it`)
  for (const locale of Object.values(siteLocaleByAppLocale)) {
    const points = (release.notes?.[locale] ?? []).filter(point => typeof point === 'string' && point.trim() !== '')
    if (points.length === 0) errors.push(`${changelogFile}: version ${release.version} has no notes in ${locale}`)
  }
}

if (warnings.length) {
  console.warn(`Content check warnings (${warnings.length}):\n${warnings.map(warning => `  - ${warning}`).join('\n')}`)
}
if (errors.length) {
  console.error(`Content check failed (${errors.length}):\n${errors.map(error => `  - ${error}`).join('\n')}`)
  process.exit(1)
}
console.log(`Content check passed: ${allKeys.size} keys in ${localeFiles.length} locales.`)
