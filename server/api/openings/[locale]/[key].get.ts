import starters from '../../../../app/data/starters.json'
import { localizeRepertoire, type Starters } from '../../../../app/utils/openings'

// One ready-made repertoire in one language, with the app labels its call to action quotes.
export default defineEventHandler((event) => {
  const locale = getRouterParam(event, 'locale')!
  const key = getRouterParam(event, 'key')!
  const data = starters as Starters
  if (!data.labels.startersTitle[locale] || !data.repertoires.some(repertoire => repertoire.key === key)) {
    throw createError({ statusCode: 404 })
  }
  return {
    opening: localizeRepertoire(data, key, locale),
    labels: Object.fromEntries(Object.entries(data.labels).map(([name, texts]) => [name, texts[locale]!])) as Record<keyof Starters['labels'], string>,
  }
})
