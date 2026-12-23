<script setup lang="ts">
import { fallbackScreenLocale, features, heroScreens, screenLocales } from '~/utils/siteContent'

const { t, locale } = useI18n()
const { pricing } = useAppConfig()
const playStoreLink = usePlayStoreLink()
const faqItems = useFaqItems()
const screenLocale = locale.value in screenLocales ? locale.value : fallbackScreenLocale
const earlyHydration = { rootMargin: '600px' }

usePageSeo({
  title: t('meta.homeTitle'),
  description: t('meta.homeDescription'),
  // The German title carries a soft hyphen for narrow screens; the OG image needs none.
  ogImageProps: { title: t('hero.title').replaceAll('\u00AD', ''), subtitle: t('hero.perks') },
})

function offer(name: string, price: number) {
  return { '@type': 'Offer', 'name': name, 'price': price.toFixed(2), 'priceCurrency': pricing.currency }
}

useSchemaOrg([
  defineWebSite({ name: 'Caïssio', inLanguage: locale.value }),
  defineWebPage({ '@type': ['WebPage', 'FAQPage'], name: t('meta.homeTitle'), description: t('meta.homeDescription') }),
  defineSoftwareApp({
    'name': 'Caïssio',
    'description': t('meta.homeDescription'),
    'operatingSystem': 'Android',
    'applicationCategory': 'EducationalApplication',
    // The app's own languages: the site's German pages say it has none in German.
    'inLanguage': ['fr', 'en', 'es', 'pt-BR'],
    'featureList': features.map(feature => t(`features.items.${feature.id}.title`)),
    'screenshot': heroScreens.map(screen => `https://caissio.app/screens/${screenLocale}/${screen}.png`),
    'downloadUrl': playStoreLink('schema'),
    'installUrl': playStoreLink('schema'),
    'image': 'https://caissio.app/logo-512.png',
    'offers': [
      offer(t('pricing.free'), 0),
      offer(`Caïssio Pro, ${t('pricing.monthly')}`, pricing.monthly),
      offer(`Caïssio Pro, ${t('pricing.yearly')}`, pricing.yearly),
      offer(`Caïssio Pro, ${t('pricing.lifetime')}`, pricing.lifetime),
    ],
  }),
  ...faqItems.value.map(item => defineQuestion({ name: item.question, acceptedAnswer: item.answer })),
])
</script>

<template>
  <div>
    <LanguageBanner v-if="locale === 'fr'" />
    <HeroSection />
    <TrustStrip />
    <LazyFeaturesSection :hydrate-on-visible="earlyHydration" />
    <LazyPricingSection :hydrate-on-visible="earlyHydration" />
    <LazyFaqSection :hydrate-on-visible="earlyHydration" />
    <LazyFinalCta :hydrate-on-visible="earlyHydration" />
  </div>
</template>
