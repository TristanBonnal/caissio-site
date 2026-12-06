import { queryCollection } from '@nuxt/content/server'
import starters from '../../../../app/data/starters.json'
import { hubEntries, type Starters } from '../../../../app/utils/openings'

const collections = { 'fr': 'openings_fr', 'en': 'openings_en', 'es': 'openings_es', 'pt-br': 'openings_pt_br' } as const

// The openings hub's entries in one language, each with the slug of its opening page when one
// is written in that language. Served by the build only: pages are prerendered, so neither the
// 270 KB of starters.json nor a content query reach the browser, only each page's payload.
export default defineEventHandler(async (event) => {
  const locale = getRouterParam(event, 'locale')!
  if (!(locale in collections)) throw createError({ statusCode: 404 })
  const pages = await queryCollection(event, collections[locale as keyof typeof collections]).select('path', 'key').all()
  return hubEntries(starters as Starters, locale).map(entry => ({
    ...entry,
    slug: pages.find(page => page.key === entry.key)?.path.slice(1) ?? null,
  }))
})
