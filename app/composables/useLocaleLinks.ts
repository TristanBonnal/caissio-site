export async function useLocaleLinks() {
  const { locales, locale } = useI18n()
  const switchLocalePath = useSwitchLocalePath()
  const localePath = useLocalePath()
  const { data: articleTranslations } = await useArticleTranslations()

  function pathFor(code: SiteLocale) {
    if (articleTranslations.value) {
      const translatedPath = articleTranslations.value[code]
      return translatedPath ? localePath(`/blog${translatedPath}`, code) : localePath('/blog', code)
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
