<script setup lang="ts">
// The page around a free tool (add-free-tools D1, D8): title, the tool in its slot, the method,
// the questions and the call to action. The text is prerendered; the tool needs JavaScript.
import { toolCampaign, toolSlug, type ToolKey } from '~/utils/tools'

const props = defineProps<{ tool: ToolKey }>()

const { t, locale } = useI18n()
const localePath = useLocalePath()

const { data: page } = await useAsyncData(`tool-${locale.value}-${props.tool}`, () =>
  queryCollection(toolCollectionFor(locale.value)).path(`/${props.tool}`).first())

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
}

const openings = await usePublishedOpenings()
provide(toolOpeningsKey, openings)

const hubPath = localePath('tools')
const pageUrl = `https://caissio.app${localePath({ name: 'tools-tool', params: { tool: toolSlug(props.tool, locale.value) } })}`

usePageSeo({ title: page.value.title, description: page.value.description })
useSchemaOrg([
  defineWebPage({ '@type': ['WebPage', 'FAQPage'] }),
  defineSoftwareApp({
    '@type': 'WebApplication',
    '@id': `${pageUrl}#tool`,
    'name': page.value.name,
    'description': page.value.description,
    'url': pageUrl,
    'applicationCategory': 'EducationalApplication',
    'operatingSystem': 'Any',
    'browserRequirements': 'Requires JavaScript',
    'inLanguage': locale.value === 'pt-br' ? 'pt-BR' : locale.value,
    'isAccessibleForFree': true,
    'offers': { price: 0, priceCurrency: 'EUR' },
  }),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Caïssio', item: localePath('/') },
      { name: t('tools.title'), item: hubPath },
      { name: page.value.name, item: pageUrl },
    ],
  }),
  ...page.value.faq.map(item => defineQuestion({ name: item.q, acceptedAnswer: item.a })),
])
</script>

<template>
  <article v-if="page" class="container-site pt-10 pb-8 sm:pt-16">
    <nav :aria-label="t('tools.breadcrumb')" class="text-sm text-muted">
      <NuxtLink :to="hubPath" class="inline-flex items-center gap-1 hover:underline">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6" /></svg>
        {{ t('tools.back') }}
      </NuxtLink>
    </nav>
    <header class="mt-6 max-w-3xl">
      <h1 class="text-3xl leading-tight font-bold sm:text-5xl">{{ page.title }}</h1>
      <p class="mt-4 text-lg text-muted">{{ page.description }}</p>
    </header>

    <ToolSlot :tool="tool" class="mt-10" />

    <ContentRenderer :value="page" class="prose-site mt-16" />

    <section class="prose-site mt-16" aria-labelledby="questions-title">
      <h2 id="questions-title">{{ t('tools.questions') }}</h2>
      <template v-for="item in page.faq" :key="item.q">
        <h3>{{ item.q }}</h3>
        <p>{{ item.a }}</p>
      </template>
    </section>

    <aside data-tool-cta class="card mt-16 flex max-w-3xl flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
      <div class="flex-1">
        <p class="font-display text-xl font-bold">{{ t(`tools.cta.${tool}.title`) }}</p>
        <p class="mt-2 text-muted">{{ t(`tools.cta.${tool}.text`) }}</p>
      </div>
      <PlayBadge :placement="toolCampaign(tool)" track-visibility />
    </aside>
  </article>
</template>
