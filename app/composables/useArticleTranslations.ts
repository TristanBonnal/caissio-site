export function useArticleTranslations() {
  const route = useRoute()
  const { locale } = useI18n()
  const getRouteBaseName = useRouteBaseName()
  const slug = computed(() => getRouteBaseName(route) === 'blog-slug' ? String(route.params.slug) : null)

  return useAsyncData(() => `blog-translations-${locale.value}-${slug.value ?? 'none'}`, async () => {
    if (!slug.value) return null
    const article = await queryCollection(blogCollectionFor(locale.value)).path(`/${slug.value}`).first()
    if (!article) return null
    const entries = await Promise.all(siteLocales.map(async (code) => {
      const translation = await queryCollection(blogCollectionFor(code)).where('translationKey', '=', article.translationKey).first()
      return [code, translation?.path ?? null] as const
    }))
    return Object.fromEntries(entries) as Record<string, string | null>
  })
}
