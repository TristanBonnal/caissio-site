<script setup lang="ts">
const dismissedStorageKey = 'caissio.languageBanner.dismissed'
const browserLanguagePrefixes: Array<[string, SiteLocale]> = [['en', 'en'], ['es', 'es'], ['pt', 'pt-br'], ['de', 'de']]

const nuxtApp = useNuxtApp()
const { t } = useI18n()
const localePath = useLocalePath()
const suggestedLocale = ref<SiteLocale | null>(null)

function suggestedLocaleFromBrowser() {
  const firstLanguage = navigator.languages?.[0] ?? navigator.language ?? ''
  const match = browserLanguagePrefixes.find(([prefix]) => firstLanguage.toLowerCase().startsWith(prefix))
  return match?.[1] ?? null
}

onMounted(async () => {
  if (localStorage.getItem(dismissedStorageKey)) return
  const candidate = suggestedLocaleFromBrowser()
  if (!candidate) return
  await nuxtApp.$i18n.loadLocaleMessages(candidate)
  suggestedLocale.value = candidate
})

function dismiss() {
  localStorage.setItem(dismissedStorageKey, '1')
  suggestedLocale.value = null
}
</script>

<template>
  <Transition name="banner">
    <div v-if="suggestedLocale" class="container-site pointer-events-none fixed inset-x-0 top-[4.5rem] z-30" :lang="suggestedLocale === 'pt-br' ? 'pt-BR' : suggestedLocale">
      <div class="card pointer-events-auto mx-auto flex max-w-3xl flex-wrap items-center gap-3 px-4 py-3 text-sm shadow-[var(--shadow-floating)] sm:flex-nowrap">
        <span class="mr-auto">{{ t('banner.text', {}, { locale: suggestedLocale }) }}</span>
        <NuxtLink :to="localePath('/', suggestedLocale)" class="button-primary px-4 py-1.5 text-sm" @click="dismiss">
          {{ t('banner.go', {}, { locale: suggestedLocale }) }}
        </NuxtLink>
        <button type="button" class="rounded-button p-2 hover:bg-tint" :aria-label="t('banner.dismiss', {}, { locale: suggestedLocale })" @click="dismiss">
          <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.banner-enter-active {
  transition: opacity 300ms var(--ease-out-soft), transform 300ms var(--ease-out-soft);
}

.banner-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}

@media (prefers-reduced-motion: reduce) {
  .banner-enter-from {
    transform: none;
  }
}
</style>
