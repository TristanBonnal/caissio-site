<script setup lang="ts">
// The home page's learning feature ends with a sentence linking the guide on learning an opening
// in the page language (seo-content-boost D3). vue-i18n's <i18n-t> is left out of the bundle
// (nuxt.config.ts, i18n.bundle.fullInstall), so the message is split around its {guide} slot.
const { t, locale } = useI18n()
const localePath = useLocalePath()

// Same key and query as the opening pages' related list: one payload entry per language.
const { data: guide } = await useAsyncData(`opening-guide-${locale.value}`, () =>
  queryCollection(blogCollectionFor(locale.value)).where('translationKey', '=', 'guide-opening').select('path', 'title').first(), {
  // The features section hydrates once visible, after the app: read the prerendered payload
  // instead of querying the content database in the browser.
  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
})

const slot = ''
const parts = computed(() => {
  const [before = '', after = ''] = t('features.items.learning.guide', { guide: slot }).split(slot)
  return { before, after }
})
</script>

<template>
  <p v-if="guide" class="mt-6 text-muted">
    {{ parts.before }}<NuxtLink :to="localePath(`/blog${guide.path}`)" class="font-semibold text-highlight underline underline-offset-4">{{ t('features.items.learning.guideLink') }}</NuxtLink>{{ parts.after }}
  </p>
</template>
