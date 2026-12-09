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
