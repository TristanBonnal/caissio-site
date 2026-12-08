<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const playStoreLink = usePlayStoreLink()
const showsAppLanguages = useAppLanguagesNote()
const isScrolled = ref(false)
const menuPanel = useTemplateRef<HTMLElement>('menuPanel')

const menuLinks = computed(() => [
  { to: `${localePath('/')}#features`, label: t('nav.features') },
  { to: `${localePath('/')}#pricing`, label: t('nav.pricing') },
  { to: `${localePath('/')}#faq`, label: t('nav.faq') },
  { to: localePath('openings'), label: t('nav.openings') },
  { to: localePath('/blog'), label: t('nav.blog') },
  { to: localePath('tools'), label: t('nav.tools') },
])

function updateScrolled() {
  isScrolled.value = window.scrollY > 8
}

function closeMenuOnLinkClick(event: MouseEvent) {
  if (event.target instanceof Element && event.target.closest('a')) menuPanel.value?.hidePopover()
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
    <div class="container-site flex h-16 items-center gap-1 max-[359px]:px-4 sm:gap-3">
      <NuxtLink :to="localePath('/')" class="mr-auto rounded-xl" :aria-label="`Caïssio, ${t('nav.home')}`">
        <AppLogo />
      </NuxtLink>
      <nav :aria-label="t('nav.mainLabel')" class="hidden lg:block">
        <ul class="flex items-center font-display text-[15px] font-medium *:whitespace-nowrap">
          <li v-for="link in menuLinks" :key="link.to">
            <NuxtLink :to="link.to" class="rounded-button px-2 py-2 hover:bg-tint">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <ThemeToggle />
      <LanguageSwitcher />
      <!-- Below 480 px the label would push the row past the screen: icon only, the label stays for screen readers. -->
      <a :href="playStoreLink('header')" class="header-download button-primary min-h-10 text-sm max-[479px]:px-3" :title="showsAppLanguages ? t('cta.appLanguages') : undefined">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 19h14" /></svg>
        <span class="max-[479px]:sr-only">{{ t('cta.download') }}</span>
      </a>
      <button
        type="button"
        popovertarget="site-menu"
        class="menu-button grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-button text-ink hover:bg-tint lg:hidden"
        :aria-label="t('nav.menu')"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" class="icon-bars h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        <svg aria-hidden="true" viewBox="0 0 24 24" class="icon-close h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>
      </button>
    </div>
    <nav id="site-menu" ref="menuPanel" popover :aria-label="t('nav.mainLabel')" class="site-menu card p-1.5" @click="closeMenuOnLinkClick">
      <ul class="font-display text-base font-medium">
        <li v-for="link in menuLinks" :key="link.to">
          <NuxtLink :to="link.to" class="flex min-h-11 items-center rounded-xl px-3 hover:bg-tint">{{ link.label }}</NuxtLink>
        </li>
      </ul>
    </nav>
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

.menu-button .icon-close,
.site-header:has(.site-menu:popover-open) .menu-button .icon-bars {
  display: none;
}

.site-header:has(.site-menu:popover-open) .menu-button .icon-close {
  display: block;
}

.site-menu {
  inset: 4rem 0.75rem auto;
  width: auto;
  height: auto;
  margin: 0;
  color: var(--c-ink);
  box-shadow: var(--shadow-raised);
}

@media (prefers-reduced-motion: no-preference) {
  .site-menu {
    transition: opacity 160ms var(--ease-out-soft), translate 160ms var(--ease-out-soft), display 160ms allow-discrete, overlay 160ms allow-discrete;
  }

  .site-menu:not(:popover-open) {
    opacity: 0;
    translate: 0 -8px;
  }

  @starting-style {
    .site-menu:popover-open {
      opacity: 0;
      translate: 0 -8px;
    }
  }
}

@media (min-width: 1024px) {
  .site-menu {
    display: none;
  }
}
</style>
