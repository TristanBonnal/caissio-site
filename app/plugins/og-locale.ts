import type { HeadTag } from '@unhead/vue'
import { ogLocaleByModuleValue } from '~/utils/og-locale'

const ogLocaleProperties = new Set(['og:locale', 'og:locale:alternate'])

// The i18n module derives og:locale from each locale's bare language (`fr`); Open Graph wants
// `language_TERRITORY` (seo-audit-fixes, design D2). Rewrites the module's tags from each
// locale's ogLocale, keeping the alternates the module chose for the page.
export default defineNuxtPlugin((nuxtApp) => {
  const ogLocales = ogLocaleByModuleValue(nuxtApp.$i18n.locales.value)

  injectHead().use({
    key: 'og-locale',
    hooks: {
      'tags:resolve'({ tags }: { tags: HeadTag[] }) {
        for (const tag of tags) {
          if (tag.tag !== 'meta' || !ogLocaleProperties.has(String(tag.props.property))) continue
          const ogLocale = ogLocales.get(String(tag.props.content))
          if (ogLocale) tag.props.content = ogLocale
        }
      },
    },
  })
})
