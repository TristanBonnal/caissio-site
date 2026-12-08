<script setup lang="ts">
import { toolKeys, toolSlug } from '~/utils/tools'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { publisher } = useAppConfig()
const route = useRoute()
const whatsNewPath = useWhatsNewPath()

// Each tool by name (improve-tool-linking D5), in toolKeys order, so a new tool joins the list.
const { data: tools } = await useAsyncData(() => `footer-tools-${locale.value}`, async () => {
  const entries = await queryCollection(toolCollectionFor(locale.value)).select('path', 'name').all()
  return toolKeys.flatMap((tool) => {
    const entry = entries.find(candidate => candidate.path === `/${tool}`)
    return entry ? [{ name: entry.name, path: localePath({ name: 'tools-tool', params: { tool: toolSlug(tool, locale.value) } }) }] : []
  })
})
</script>

<template>
  <footer class="site-footer mt-24 border-t border-line bg-surface/50">
    <div class="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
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
      <nav v-if="tools?.length" aria-labelledby="footer-tools-title">
        <p id="footer-tools-title" class="font-display text-sm font-semibold">
          <NuxtLink :to="localePath('tools')" class="hover:underline">{{ t('footer.tools') }}</NuxtLink>
        </p>
        <ul class="mt-3 space-y-2.5">
          <li v-for="entry in tools" :key="entry.path">
            <NuxtLink :to="entry.path" class="hover:underline">{{ entry.name }}</NuxtLink>
          </li>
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
