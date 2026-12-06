import type { HubEntry } from '~/utils/openings'

// The app's ready-made repertoires in the page language, in the app's order, each with the
// path of its opening page when that page is written in this language (null otherwise).
export async function usePublishedOpenings() {
  const { locale } = useI18n()
  const localePath = useLocalePath()
  const { data: entries } = await useFetch<(HubEntry & { slug: string | null })[]>(`/api/openings/${locale.value}`, {
    key: `openings-hub-${locale.value}`,
    // The home page hydrates its features section once visible, after the app has hydrated:
    // the default would then fetch the API, which the static site does not serve.
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
  })
  return computed(() => (entries.value ?? []).map(({ slug, ...entry }) => ({
    ...entry,
    path: slug ? localePath({ name: 'openings-slug', params: { slug } }) : null,
  })))
}
