import { queryCollection } from '@nuxt/content/server'
import starters from '../../../../app/data/starters.json'
import { isSiteLocale, openingCollectionFor } from '../../../../app/composables/useContentCollections'
import { hubEntries, type Starters } from '../../../../app/utils/openings'

// The openings hub's entries in one language, each with the slug of its opening page when one
// is written in that language. Served by the build only: pages are prerendered, so neither the
// 270 KB of starters.json nor a content query reach the browser, only each page's payload.
export default defineEventHandler(async (event) => {
  const locale = getRouterParam(event, 'locale')!
  if (!isSiteLocale(locale)) throw createError({ statusCode: 404 })
  const pages = await queryCollection(event, openingCollectionFor(locale)).select('path', 'key').all()
  return hubEntries(starters as Starters, locale).map(entry => ({
    ...entry,
    slug: pages.find(page => page.key === entry.key)?.path.slice(1) ?? null,
  }))
})
