import starters from '../../../../app/data/starters.json'
import { isAppLocale } from '../../../../app/utils/app-locales'
import { localizeRepertoire, type Starters } from '../../../../app/utils/openings'

// One ready-made repertoire in one language, with the app labels its call to action quotes.
// The labels and the name it quotes are those the app shows: in English on a phone whose
// language the app lacks (add-german-language D2).
export default defineEventHandler((event) => {
  const locale = getRouterParam(event, 'locale')!
  const key = getRouterParam(event, 'key')!
  const data = starters as Starters
  const repertoire = data.repertoires.find(candidate => candidate.key === key)
  if (!data.labels.startersTitle[locale] || !repertoire) {
    throw createError({ statusCode: 404 })
  }
  const appLocale = isAppLocale(locale) ? locale : 'en'
  return {
    opening: localizeRepertoire(data, key, locale),
    labels: Object.fromEntries(Object.entries(data.labels).map(([name, texts]) => [name, texts[appLocale]!])) as Record<keyof Starters['labels'], string>,
    appName: repertoire.name[appLocale]!,
  }
})
