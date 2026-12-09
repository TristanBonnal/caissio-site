<script setup lang="ts">
import { toolKeys, toolSlug } from '~/utils/tools'

definePageMeta({
  i18n: { paths: { 'fr': '/outils', 'en': '/tools', 'es': '/herramientas', 'pt-br': '/ferramentas', 'de': '/tools' } },
})

const { t, locale } = useI18n()
const localePath = useLocalePath()

const [{ data: intro }, { data: pages }, { data: start }] = await Promise.all([
  useAsyncData(`tools-intro-${locale.value}`, () => queryCollection(pageCollectionFor(locale.value)).path('/tools').first()),
  useAsyncData(`tools-${locale.value}`, () => queryCollection(toolCollectionFor(locale.value)).select('path', 'name', 'summary').all()),
  // Where to start, after the tools (seo-content-boost D4).
  useAsyncData(`tools-start-${locale.value}`, () => queryCollection(pageCollectionFor(locale.value)).path('/tools-start').first()),
])

// In the order of toolKeys: which opening, its name, the training week, the rating.
const tools = computed(() => toolKeys.flatMap((tool) => {
  const page = pages.value?.find(candidate => candidate.path === `/${tool}`)
  return page ? [{ tool, name: page.name, summary: page.summary, path: localePath({ name: 'tools-tool', params: { tool: toolSlug(tool, locale.value) } }) }] : []
}))

usePageSeo({ title: t('meta.toolsTitle'), description: t('meta.toolsDescription') })
const itemListId = `https://caissio.app${localePath('tools')}#tools`
useSchemaOrg([
  defineWebPage({ '@type': 'CollectionPage', 'mainEntity': { '@id': itemListId } }),
  defineItemList({
    '@id': itemListId,
    itemListElement: tools.value.map((entry, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': entry.name,
      'url': `https://caissio.app${entry.path}`,
    })),
  }),
])
</script>

<template>
  <div class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ intro?.title }}</h1>
    <ContentRenderer v-if="intro" :value="intro" class="prose-site mt-6" />

    <ul class="mt-12 grid gap-5 sm:grid-cols-2">
      <li v-for="entry in tools" :key="entry.tool">
        <NuxtLink :to="entry.path" class="card group flex h-full flex-col gap-3 p-6 transition-shadow hover:shadow-[var(--shadow-raised)] sm:p-8">
          <ToolIcon :tool="entry.tool" class="h-10 w-10 text-highlight" />
          <h2 class="text-2xl font-bold group-hover:underline group-hover:decoration-soft group-hover:underline-offset-4">{{ entry.name }}</h2>
          <p class="text-muted">{{ entry.summary }}</p>
        </NuxtLink>
      </li>
    </ul>

    <section v-if="start" data-hub-start class="mt-16 max-w-3xl">
      <ContentRenderer :value="start" class="prose-site" />
    </section>
  </div>
</template>
