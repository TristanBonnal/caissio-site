// The free tools (add-free-tools D1): their keys, slugs per language and campaigns. One page,
// app/pages/tools/[tool].vue, serves the four: four route records instead of twenty in the
// router every page loads.

export const toolKeys = ['quiz', 'finder', 'plan', 'elo'] as const
export type ToolKey = typeof toolKeys[number]

const toolSlugs: Record<ToolKey, Record<string, string>> = {
  'quiz': { 'fr': 'quelle-ouverture-jouer', 'en': 'which-chess-opening-to-play', 'es': 'que-apertura-jugar', 'pt-br': 'qual-abertura-jogar', 'de': 'welche-eroeffnung-spielen' },
  'finder': { 'fr': 'nom-d-une-ouverture', 'en': 'opening-name-finder', 'es': 'nombre-de-una-apertura', 'pt-br': 'nome-da-abertura', 'de': 'eroeffnung-finden' },
  'plan': { 'fr': 'plan-d-entrainement', 'en': 'chess-training-plan', 'es': 'plan-de-entrenamiento', 'pt-br': 'plano-de-treino', 'de': 'trainingsplan' },
  'elo': { 'fr': 'calcul-elo', 'en': 'elo-calculator', 'es': 'calculadora-elo', 'pt-br': 'calculadora-elo', 'de': 'elo-rechner' },
}

/** The slug of [tool] in [locale]'s path, as in /outils/<slug>/. */
export function toolSlug(tool: ToolKey, locale: string) {
  return toolSlugs[tool][locale] ?? toolSlugs[tool].en!
}

/** The tool whose slug in [locale] is [slug], if any. */
export function toolFromSlug(slug: string, locale: string): ToolKey | undefined {
  return toolKeys.find(tool => toolSlugs[tool][locale] === slug)
}

// The article that goes with each tool, by its translationKey (improve-tool-linking D2).
const toolGuides: Record<ToolKey, string> = { quiz: 'guide-opening', finder: 'guide-analysis', plan: 'guide-improve', elo: 'guide-improve' }

/** The translationKey of the guide linked from [tool]'s page. */
export function toolGuide(tool: ToolKey) {
  return toolGuides[tool]
}

// The tools page's path per language, as app/pages/tools/index.vue declares it.
const toolsPagePaths: Record<string, string> = { 'fr': '/outils/', 'en': '/en/tools/', 'es': '/es/herramientas/', 'pt-br': '/pt-br/ferramentas/', 'de': '/de/tools/' }

/** The path of [tool]'s page in [locale], for the build checks (improve-tool-linking D6). */
export function toolPath(tool: ToolKey, locale: string) {
  return `${toolsPagePaths[locale]}${toolSlug(tool, locale)}/`
}

/** The install referrer campaign of a tool page's call to action. */
export function toolCampaign(tool: ToolKey) {
  return `tool-${tool}`
}
