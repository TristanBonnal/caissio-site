<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { publisher } = useAppConfig()
const route = useRoute()
const whatsNewPath = useWhatsNewPath()
</script>

<template>
  <footer class="site-footer mt-24 border-t border-line bg-surface/50">
    <div class="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div class="space-y-4">
        <AppLogo />
        <p class="max-w-xs text-muted">{{ t('footer.tagline') }}</p>
        <PlayBadge placement="footer" track-visibility />
      </div>
      <nav :aria-label="t('nav.mainLabel')">
        <ul class="space-y-2.5">
          <li><NuxtLink :to="localePath('openings')" class="hover:underline">{{ t('footer.openings') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('tools')" class="hover:underline">{{ t('footer.tools') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('/blog')" class="hover:underline">{{ t('footer.blog') }}</NuxtLink></li>
          <li><NuxtLink :to="whatsNewPath" class="hover:underline">{{ t('footer.whatsNew') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('about')" class="hover:underline">{{ t('footer.about') }}</NuxtLink></li>
          <li><NuxtLink :to="{ path: localePath('/feedback'), query: { from: route.path } }" class="hover:underline">{{ t('footer.feedback') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('/privacy')" class="hover:underline">{{ t('footer.privacy') }}</NuxtLink></li>
          <li><NuxtLink :to="localePath('/legal')" class="hover:underline">{{ t('footer.legal') }}</NuxtLink></li>
        </ul>
      </nav>
      <div class="space-y-3">
        <p class="font-display text-sm font-semibold">{{ t('nav.language') }}</p>
        <LanguageSwitcher placement="footer" />
      </div>
    </div>
    <div class="container-site space-y-1 border-t border-line py-6 text-sm text-muted">
      <p>© {{ publisher.copyrightYear }} {{ publisher.name }} · {{ t('footer.notAffiliated') }}</p>
      <p>{{ t('footer.googlePlayTrademark') }}</p>
    </div>
  </footer>
</template>
