<script setup lang="ts">
const { t, locale } = useI18n()
const { formatDate } = useFormat()

const { data: page } = await useAsyncData(`privacy-${locale.value}`, () => queryCollection(pageCollectionFor(locale.value)).path('/privacy').first())

usePageSeo({ title: t('meta.privacyTitle'), description: t('meta.privacyDescription') })
</script>

<template>
  <article class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ page?.title }}</h1>
    <p v-if="page" class="mt-3 text-muted">{{ t('page.updated', { date: formatDate(page.updated) }) }}</p>
    <ContentRenderer v-if="page" :value="page" class="prose-site mt-10" />
  </article>
</template>
