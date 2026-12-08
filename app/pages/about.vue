<script setup lang="ts">
definePageMeta({
  i18n: { paths: { 'fr': '/a-propos', 'en': '/about', 'es': '/acerca-de', 'pt-br': '/sobre', 'de': '/ueber' } },
})

const { t, locale } = useI18n()

const { data: page } = await useAsyncData(`about-${locale.value}`, () => queryCollection(pageCollectionFor(locale.value)).path('/about').first())

const author = useAuthor()

usePageSeo({ title: t('meta.aboutTitle'), description: t('meta.aboutDescription') })
useSchemaOrg([
  defineWebPage({ '@type': 'AboutPage', 'mainEntity': { '@id': 'https://caissio.app/#identity' } }),
  author.person,
])
</script>

<template>
  <article class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ page?.title }}</h1>
    <ContentRenderer v-if="page" :value="page" class="about-text prose-site mt-6" />

    <aside class="card mt-16 flex max-w-3xl flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
      <div class="flex-1">
        <p class="font-display text-xl font-bold">{{ t('about.ctaTitle') }}</p>
        <p class="mt-2 text-muted">{{ t('about.ctaText') }}</p>
      </div>
      <PlayBadge placement="about" track-visibility />
    </aside>
  </article>
</template>

<style scoped>
/* The definition sentence opens the page as its lede. */
.about-text :deep(> p:first-child) {
  font-size: 1.25rem;
  line-height: 1.5;
}
</style>
