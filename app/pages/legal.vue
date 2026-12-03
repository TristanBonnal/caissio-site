<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { publisher } = useAppConfig()
// Set at build time from LEGAL_HOST_* (nuxt.config.ts); publication refuses empty details.
const host = __LEGAL_HOST__
const hasHost = [host.name, host.address, host.phone].every(value => value.trim() !== '')
const phoneHref = `tel:${host.phone.replace(/[^\d+]/g, '')}`

usePageSeo({ title: t('meta.legalTitle'), description: t('meta.legalDescription') })
</script>

<template>
  <article class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ t('legal.title') }}</h1>
    <div class="prose-site mt-10">
      <h2>{{ t('legal.publisherTitle') }}</h2>
      <p>{{ t('legal.publisherText', { name: publisher.name }) }}</p>

      <h2>{{ t('legal.directorTitle') }}</h2>
      <p>{{ publisher.name }}</p>

      <h2>{{ t('legal.contactTitle') }}</h2>
      <p>{{ t('legal.contactText') }} <a :href="`mailto:${publisher.email}`">{{ publisher.email }}</a></p>

      <template v-if="hasHost">
        <h2>{{ t('legal.hostTitle') }}</h2>
        <p>{{ host.name }}, {{ host.address }} · {{ t('legal.hostPhone') }} <a :href="phoneHref" class="whitespace-nowrap">{{ host.phone }}</a></p>
      </template>

      <h2>{{ t('legal.licenseTitle') }}</h2>
      <p>{{ t('legal.licenseText') }} <a :href="publisher.licenseUrl">{{ t('legal.licenseLink') }}</a></p>

      <h2>{{ t('legal.sourceTitle') }}</h2>
      <p>{{ t('legal.sourceText', { email: publisher.email }) }}</p>

      <h2>{{ t('legal.piecesTitle') }}</h2>
      <p>{{ t('legal.piecesText', { name: publisher.name }) }}</p>

      <h2>{{ t('legal.trademarksTitle') }}</h2>
      <p>{{ t('footer.notAffiliated') }} {{ t('footer.googlePlayTrademark') }}</p>

      <p>© {{ publisher.copyrightYear }} {{ publisher.name }} · <NuxtLink :to="localePath('/privacy')">{{ t('legal.privacyLink') }}</NuxtLink></p>
    </div>
  </article>
</template>
