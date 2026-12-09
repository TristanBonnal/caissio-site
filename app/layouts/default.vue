<script setup lang="ts">
const { t } = useI18n()
const { playStore, app } = useAppConfig()

// The site identity (nuxt.config.ts) gains, in the page language, its description and the
// profiles of Caïssio itself (seo-foundations, design D6); merged into the node by its @id.
useSchemaOrg([
  defineOrganization({
    '@id': 'https://caissio.app/#identity',
    'description': t('meta.organizationDescription'),
    'sameAs': [`https://play.google.com/store/apps/details?id=${playStore.packageName}`, ...app.profiles],
  }),
  // The brand as visitors type it, without the diaeresis (seo-quick-wins D1); merged into the
  // page language's WebSite node by its @id.
  defineWebSite({ alternateName: 'Caissio' }),
])
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <SiteHeader />
    <main id="main" class="flex-1">
      <slot />
    </main>
    <SiteFooter />
    <StickyDownloadBar />
  </div>
</template>
