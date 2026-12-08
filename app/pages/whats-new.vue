<script setup lang="ts">
import changelog from '~/data/changelog.json'

// The app ships notes in four languages: no German page (add-german-language D5).
definePageMeta({
  i18n: { locales: ['fr', 'en', 'es', 'pt-br'] },
})

type SiteLocale = keyof (typeof changelog)[number]['notes']

const { t, locale } = useI18n()
const { formatDate } = useFormat()

const releases = computed(() => changelog.map(release => ({
  version: release.version,
  date: release.date,
  points: release.notes[locale.value as SiteLocale] ?? release.notes.en,
})))

usePageSeo({ title: t('meta.whatsNewTitle'), description: t('meta.whatsNewDescription') })
</script>

<template>
  <div class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ t('whatsNew.title') }}</h1>
    <p class="mt-4 max-w-2xl text-lg text-muted">{{ t('whatsNew.intro') }}</p>

    <ol class="mt-12 max-w-3xl space-y-6">
      <li v-for="(release, index) in releases" :key="release.version" v-reveal class="card p-6 sm:p-8">
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
          <h2 class="text-2xl font-bold">{{ t('whatsNew.version', { version: release.version }) }}</h2>
          <span v-if="index === 0" class="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-on-primary">{{ t('whatsNew.latest') }}</span>
          <time :datetime="release.date" class="text-muted sm:ml-auto">{{ formatDate(release.date) }}</time>
        </div>
        <ul class="mt-4 list-disc space-y-2 pl-5 marker:text-soft">
          <li v-for="point in release.points" :key="point">{{ point }}</li>
        </ul>
      </li>
    </ol>

    <aside class="card mt-16 flex max-w-3xl flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
      <div class="flex-1">
        <p class="font-display text-xl font-bold">{{ t('whatsNew.ctaTitle') }}</p>
        <p class="mt-2 text-muted">{{ t('whatsNew.ctaText') }}</p>
      </div>
      <PlayBadge placement="whats-new" track-visibility />
    </aside>
  </div>
</template>
