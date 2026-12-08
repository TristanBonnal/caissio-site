<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const playStoreLink = usePlayStoreLink()
const whatsNewPath = useWhatsNewPath()
const showsAppLanguages = useAppLanguagesNote()
const isScrolled = ref(false)

function updateScrolled() {
  isScrolled.value = window.scrollY > 8
}

onMounted(() => {
  updateScrolled()
  window.addEventListener('scroll', updateScrolled, { passive: true })
})

onBeforeUnmount(() => window.removeEventListener('scroll', updateScrolled))
</script>

<template>
  <header class="site-header sticky top-0 z-40" :class="{ 'is-scrolled': isScrolled }">
    <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-button focus:bg-card focus:px-4 focus:py-2">{{ t('nav.skip') }}</a>
    <div class="container-site flex h-16 items-center gap-3">
      <NuxtLink :to="localePath('/')" class="mr-auto rounded-xl" :aria-label="`Caïssio, ${t('nav.home')}`">
        <AppLogo />
      </NuxtLink>
      <nav :aria-label="t('nav.mainLabel')" class="hidden lg:block">
        <ul class="flex items-center font-display text-[15px] font-medium *:whitespace-nowrap">
          <li><NuxtLink :to="`${localePath('/')}#features`" class="rounded-button px-2 py-2 hover:bg-tint">{{ t('nav.features') }}</NuxtLink></li>
          <li><NuxtLink :to="`${localePath('/')}#pricing`" class="rounded-button px-2 py-2 hover:bg-tint">{{ t('nav.pricing') }}</NuxtLink></li>
          <li><NuxtLink :to="`${localePath('/')}#faq`" class="rounded-button px-2 py-2 hover:bg-tint">{{ t('nav.faq') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('openings')" class="rounded-button px-2 py-2 hover:bg-tint">{{ t('nav.openings') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('/blog')" class="rounded-button px-2 py-2 hover:bg-tint">{{ t('nav.blog') }}</NuxtLink></li>
          <li><NuxtLink :to="whatsNewPath" class="rounded-button px-2 py-2 hover:bg-tint">{{ t('nav.whatsNew') }}</NuxtLink></li>
        </ul>
      </nav>
      <ThemeToggle />
      <LanguageSwitcher />
      <a :href="playStoreLink('header')" class="header-download button-primary text-sm" :title="showsAppLanguages ? t('cta.appLanguages') : undefined">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14" /></svg>
        {{ t('cta.download') }}
      </a>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  background: color-mix(in srgb, var(--c-canvas) 78%, transparent);
  backdrop-filter: saturate(1.4) blur(14px);
  -webkit-backdrop-filter: saturate(1.4) blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color 240ms var(--ease-out-soft), box-shadow 240ms var(--ease-out-soft);
}

.site-header.is-scrolled {
  border-bottom-color: var(--c-line);
  box-shadow: 0 6px 24px var(--c-shadow);
}
</style>
