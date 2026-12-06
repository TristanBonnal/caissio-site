// The paths of an opening page in each language, linked by the repertoire's key as articles
// are by their translationKey (add-opening-pages D3); null where a language has none yet.
export function useOpeningTranslations() {
  const route = useRoute()
  const { locale } = useI18n()
  const getRouteBaseName = useRouteBaseName()
  const slug = computed(() => getRouteBaseName(route) === 'openings-slug' ? String(route.params.slug) : null)

  return useAsyncData(() => `opening-translations-${locale.value}-${slug.value ?? 'none'}`, async () => {
    if (!slug.value) return null
    const opening = await queryCollection(openingCollectionFor(locale.value)).path(`/${slug.value}`).first()
    if (!opening) return null
    const entries = await Promise.all(siteLocales.map(async (code) => {
      const translation = await queryCollection(openingCollectionFor(code)).where('key', '=', opening.key).first()
      return [code, translation?.path ?? null] as const
    }))
    return Object.fromEntries(entries) as Record<string, string | null>
  })
}
