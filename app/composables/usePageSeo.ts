export function usePageSeo(options: { title: string, description: string, ogImageProps?: Record<string, string>, noIndex?: boolean }) {
  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: 'website',
    ogSiteName: 'Caïssio',
    twitterCard: 'summary_large_image',
    robots: options.noIndex ? 'noindex, follow' : undefined,
  })
  if (!options.noIndex) {
    defineOgImage('Card', { title: options.title, ...options.ogImageProps })
  }
}
