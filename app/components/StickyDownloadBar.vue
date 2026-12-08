<script setup lang="ts">
const { t } = useI18n()
const playStoreLink = usePlayStoreLink()
const { isAnyAnchorVisible } = useDownloadAnchors()
const showsAppLanguages = useAppLanguagesNote()
const isReady = ref(false)

onMounted(() => {
  document.documentElement.classList.add('sticky-bar-mode')
  requestAnimationFrame(() => (isReady.value = true))
})

onBeforeUnmount(() => document.documentElement.classList.remove('sticky-bar-mode'))

const isShown = computed(() => isReady.value && !isAnyAnchorVisible.value)
</script>

<template>
  <div class="sticky-bar md:hidden" :class="{ 'is-shown': isShown }" :aria-hidden="!isShown" :inert="!isShown">
    <div class="sticky-bar-inner flex items-center gap-3 rounded-card bg-card px-4 py-2.5">
      <AppLogo v-if="!showsAppLanguages" class="sticky-logo" />
      <span v-else class="text-xs leading-snug text-muted">{{ t('cta.appLanguages') }}</span>
      <span class="sr-only">{{ t('cta.stickyText') }}</span>
      <a :href="playStoreLink('sticky')" class="button-primary ml-auto text-sm">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14" /></svg>
        {{ t('cta.download') }}
      </a>
    </div>
  </div>
</template>

<style scoped>
.sticky-bar {
  position: fixed;
  inset: auto 0 0;
  z-index: 45;
  padding: 0 12px max(12px, env(safe-area-inset-bottom));
  transform: translateY(calc(100% + 12px));
  transition: transform 360ms var(--ease-out-soft);
  pointer-events: none;
}

.sticky-bar.is-shown {
  transform: none;
  pointer-events: auto;
}

.sticky-bar-inner {
  border: 1px solid var(--c-line);
  box-shadow: var(--shadow-floating);
}

.sticky-logo :deep(.text-xl) {
  font-size: 1.05rem;
}

@media (prefers-reduced-motion: reduce) {
  .sticky-bar {
    transition: opacity 200ms linear;
    transform: none;
    opacity: 0;
  }

  .sticky-bar.is-shown {
    opacity: 1;
  }
}
</style>
