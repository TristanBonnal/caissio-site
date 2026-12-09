<script setup lang="ts">
definePageMeta({
  i18n: { paths: { 'fr': '/ouvertures', 'en': '/openings', 'es': '/aperturas', 'pt-br': '/aberturas', 'de': '/eroeffnungen' } },
})

const { t, locale } = useI18n()
const localePath = useLocalePath()

const [{ data: intro }, { data: guide }, openings] = await Promise.all([
  useAsyncData(`openings-intro-${locale.value}`, () => queryCollection(pageCollectionFor(locale.value)).path('/openings').first()),
  // The guide after the groups, with its common questions (seo-quick-wins D4).
  useAsyncData(`openings-guide-${locale.value}`, () => queryCollection(pageCollectionFor(locale.value)).path('/openings-guide').first()),
  usePublishedOpenings(),
])
const questions = computed(() => guide.value?.faq ?? [])

// The hub lists only the openings already written in the page language (design, migration plan).
const published = computed(() => openings.value.flatMap(entry => entry.path ? [{ ...entry, path: entry.path }] : []))
const groups = computed(() => (['white', 'black'] as const)
  .map(side => ({ side, title: t(`openings.${side}`), entries: published.value.filter(entry => entry.side === side) }))
  .filter(group => group.entries.length))

usePageSeo({ title: t('meta.openingsTitle'), description: t('meta.openingsDescription') })
const itemListId = `https://caissio.app${localePath('openings')}#openings`
useSchemaOrg([
  defineWebPage({ '@type': ['CollectionPage', 'FAQPage'], 'mainEntity': { '@id': itemListId } }),
  defineItemList({
    '@id': itemListId,
    itemListElement: published.value.map((entry, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': entry.name,
      'url': `https://caissio.app${entry.path}`,
    })),
  }),
  ...questions.value.map(item => defineQuestion({ name: item.q, acceptedAnswer: item.a })),
])
</script>

<template>
  <div class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ intro?.title }}</h1>
    <ContentRenderer v-if="intro" :value="intro" class="prose-site mt-6" />

    <section v-for="group in groups" :key="group.side" class="mt-14" :aria-labelledby="`openings-${group.side}`">
      <h2 :id="`openings-${group.side}`" class="text-2xl font-bold sm:text-3xl">{{ group.title }}</h2>
      <ul class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="entry in group.entries" :key="entry.key">
          <NuxtLink :to="entry.path" class="card group flex h-full gap-4 p-4 transition-shadow hover:shadow-[var(--shadow-raised)] sm:flex-col sm:p-5">
            <NuxtPicture
              :src="entry.thumbnail"
              :alt="t('openings.hubDiagramAlt', { opening: entry.name, line: entry.diagramLine })"
              width="240"
              height="240"
              sizes="96px sm:240px"
              format="avif,webp"
              loading="lazy"
              class="block w-24 shrink-0 sm:w-60"
              :img-attrs="{ class: 'block h-auto w-full rounded-button' }"
            />
            <div>
              <h3 class="text-xl font-bold group-hover:underline group-hover:decoration-soft group-hover:underline-offset-4">{{ entry.name }}</h3>
              <p class="mt-2 text-muted">{{ entry.idea }}</p>
              <p class="mt-2 text-sm font-semibold text-highlight">{{ t('openings.chapters', entry.chapterCount) }}</p>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </section>

    <section v-if="guide" data-hub-guide class="mt-16">
      <ContentRenderer :value="guide" class="prose-site" />
    </section>
    <CommonQuestions v-if="questions.length" data-hub-questions :title="t('openings.questions')" :items="questions" heading-id="hub-questions-title" />
  </div>
</template>
