// The where-to-start sections of the tools page and the blog listing (seo-content-boost D4),
// content/pages/<locale>/{tools,blog}-start.md, run by check:content.
import { writtenWords } from './opening-content.mjs'

export const HUB_START_WORDS_MIN = 80
export const HUB_START_WORDS_MAX = 150

const prefixes = { 'fr': '', 'en': '/en', 'es': '/es', 'pt-br': '/pt-br', 'de': '/de' }
const openingGuides = {
  'fr': 'apprendre-une-ouverture-aux-echecs',
  'en': 'how-to-learn-a-chess-opening',
  'es': 'como-aprender-una-apertura-de-ajedrez',
  'pt-br': 'como-aprender-uma-abertura-de-xadrez',
  'de': 'schacheroeffnung-lernen',
}
const analysisGuides = {
  'fr': 'analyser-ses-parties-d-echecs',
  'en': 'how-to-analyze-your-chess-games',
  'es': 'como-analizar-tus-partidas-de-ajedrez',
  'pt-br': 'como-analisar-suas-partidas-de-xadrez',
  'de': 'schachpartien-analysieren',
}
const openingHubs = { 'fr': '/ouvertures/', 'en': '/en/openings/', 'es': '/es/aperturas/', 'pt-br': '/pt-br/aberturas/', 'de': '/de/eroeffnungen/' }

/** The pages a hub's where-to-start section links, in the specs' order (blog and free-tools). */
export function hubStartLinks(hub, locale) {
  const blog = `${prefixes[locale]}/blog/`
  return hub === 'blog'
    ? [`${blog}${openingGuides[locale]}/`, `${blog}${analysisGuides[locale]}/`, openingHubs[locale]]
    : [`${blog}${openingGuides[locale]}/`, openingHubs[locale]]
}

export function hubStartFaults(file, markdown, links) {
  const faults = []
  const count = writtenWords(markdown)
  if (count < HUB_START_WORDS_MIN || count > HUB_START_WORDS_MAX) {
    faults.push(`${file}: ${count} words, ${HUB_START_WORDS_MIN} to ${HUB_START_WORDS_MAX} expected`)
  }
  for (const path of links.filter(path => !new RegExp(`\\]\\(${path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[#)]`).test(markdown))) {
    faults.push(`${file}: does not link ${path}`)
  }
  return faults
}

// The guide at the end of each openings hub and the learning guide's questions (seo-quick-wins D5).
export const HUB_GUIDE_WORDS_MIN = 300
export const HUB_GUIDE_WORDS_MAX = 500
const QUESTIONS_MIN = 3
const QUESTIONS_MAX = 5

/** The pages of a hub's openings, from their slugs in the hub's language. */
export function hubOpeningPaths(locale, slugs) {
  return slugs.map(slug => `${openingHubs[locale]}${slug}/`)
}

function questionCount(markdown) {
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
  return [...frontmatter.matchAll(/^[ \t]+-[ \t]+q:/gm)].length
}

function questionFaults(file, markdown) {
  const count = questionCount(markdown)
  return count < QUESTIONS_MIN || count > QUESTIONS_MAX ? [`${file}: ${count} questions, ${QUESTIONS_MIN} to ${QUESTIONS_MAX} expected`] : []
}

export function hubGuideFaults(file, markdown, openingPaths) {
  const faults = []
  const count = writtenWords(markdown)
  if (count < HUB_GUIDE_WORDS_MIN || count > HUB_GUIDE_WORDS_MAX) {
    faults.push(`${file}: ${count} words, ${HUB_GUIDE_WORDS_MIN} to ${HUB_GUIDE_WORDS_MAX} expected`)
  }
  for (const path of openingPaths.filter(path => !markdown.includes(`](${path})`) && !markdown.includes(`](${path}#`))) {
    faults.push(`${file}: does not link ${path}`)
  }
  return [...faults, ...questionFaults(file, markdown)]
}

export function guideQuestionFaults(file, markdown) {
  return questionFaults(file, markdown)
}
