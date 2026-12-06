export async function useLocaleLinks() {
  const { locales, locale } = useI18n()
  const switchLocalePath = useSwitchLocalePath()
  const localePath = useLocalePath()
  // Both called before awaiting: the Nuxt context is gone after the first await.
  const [{ data: articleTranslations }, { data: openingTranslations }] = await Promise.all([useArticleTranslations(), useOpeningTranslations()])

  function pathFor(code: SiteLocale) {
    if (articleTranslations.value) {
      const translatedPath = articleTranslations.value[code]
      return translatedPath ? localePath(`/blog${translatedPath}`, code) : localePath('/blog', code)
    }
    if (openingTranslations.value) {
      const translatedPath = openingTranslations.value[code]
      return translatedPath
        ? localePath({ name: 'openings-slug', params: { slug: translatedPath.slice(1) } }, code)
        : localePath('openings', code)
    }
    return switchLocalePath(code) || localePath('/', code)
  }

  return computed(() => locales.value.map(entry => ({
    code: entry.code,
    name: entry.name ?? entry.code,
    language: entry.language ?? entry.code,
    isCurrent: entry.code === locale.value,
    path: pathFor(entry.code),
  })))
}
