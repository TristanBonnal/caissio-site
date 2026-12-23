<script setup lang="ts">
// A home page feature ends with a sentence linking the guide on its subject in the page language
// (seo-content-boost D3). vue-i18n's <i18n-t> is left out of the bundle
// (nuxt.config.ts, i18n.bundle.fullInstall), so the message is split around its {guide} slot.
import type { GuidedFeatureId } from '~/utils/siteContent'
import { featureGuides } from '~/utils/siteContent'

const props = defineProps<{ featureId: GuidedFeatureId }>()

const { t, locale } = useI18n()
const localePath = useLocalePath()

const translationKey = featureGuides[props.featureId]

// The opening guide shares its key and query with the opening pages' related list: one payload
// entry per language.
const { data: guide } = await useAsyncData(`${translationKey === 'guide-opening' ? 'opening-guide' : translationKey}-${locale.value}`, () =>
  queryCollection(blogCollectionFor(locale.value)).where('translationKey', '=', translationKey).select('path', 'title').first(), {
  // The features section hydrates once visible, after the app: read the prerendered payload
  // instead of querying the content database in the browser.
  getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
})

const slot = ''
const parts = computed(() => {
  const [before = '', after = ''] = t(`features.items.${props.featureId}.guide`, { guide: slot }).split(slot)
  return { before, after }
})
</script>

<template>
  <p v-if="guide" class="mt-6 text-muted">
    {{ parts.before }}<NuxtLink :to="localePath(`/blog${guide.path}`)" class="font-semibold text-highlight underline underline-offset-4">{{ t(`features.items.${featureId}.guideLink`) }}</NuxtLink>{{ parts.after }}
  </p>
</template>
