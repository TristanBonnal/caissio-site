const blogCollections = {
  'fr': 'blog_fr',
  'en': 'blog_en',
  'es': 'blog_es',
  'pt-br': 'blog_pt_br',
  'de': 'blog_de',
} as const

const pageCollections = {
  'fr': 'pages_fr',
  'en': 'pages_en',
  'es': 'pages_es',
  'pt-br': 'pages_pt_br',
  'de': 'pages_de',
} as const

const openingCollections = {
  'fr': 'openings_fr',
  'en': 'openings_en',
  'es': 'openings_es',
  'pt-br': 'openings_pt_br',
  'de': 'openings_de',
} as const

const toolCollections = {
  'fr': 'tools_fr',
  'en': 'tools_en',
  'es': 'tools_es',
  'pt-br': 'tools_pt_br',
  'de': 'tools_de',
} as const

export type SiteLocale = keyof typeof blogCollections

export function isSiteLocale(code: string): code is SiteLocale {
  return code in blogCollections
}

export function blogCollectionFor(locale: string) {
  return blogCollections[isSiteLocale(locale) ? locale : 'fr']
}

export function openingCollectionFor(locale: string) {
  return openingCollections[isSiteLocale(locale) ? locale : 'fr']
}

export function toolCollectionFor(locale: string) {
  return toolCollections[isSiteLocale(locale) ? locale : 'fr']
}

export function pageCollectionFor(locale: string) {
  return pageCollections[isSiteLocale(locale) ? locale : 'fr']
}

export const siteLocales = Object.keys(blogCollections) as SiteLocale[]
