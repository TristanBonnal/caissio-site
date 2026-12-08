<script setup lang="ts">
// The page around a free tool (add-free-tools D1, D8): title, the tool in its slot, the method,
// the questions and the call to action. The text is prerendered; the tool needs JavaScript.
import { toolCampaign, toolGuide, toolKeys, toolSlug, type ToolKey } from '~/utils/tools'

const props = defineProps<{ tool: ToolKey }>()

const { t, locale } = useI18n()
const localePath = useLocalePath()

const { data: page } = await useAsyncData(`tool-${locale.value}-${props.tool}`, () =>
  queryCollection(toolCollectionFor(locale.value)).path(`/${props.tool}`).first())

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
}

// The other tools then the tool's guide (improve-tool-linking D1, D2), in the page language.
const { data: related } = await useAsyncData(`tool-related-${locale.value}-${props.tool}`, async () => {
  const [tools, guide] = await Promise.all([
    queryCollection(toolCollectionFor(locale.value)).select('path', 'name').all(),
    queryCollection(blogCollectionFor(locale.value)).where('translationKey', '=', toolGuide(props.tool)).select('path', 'title').first(),
  ])
  const others = toolKeys.filter(tool => tool !== props.tool).flatMap((tool) => {
    const other = tools.find(entry => entry.path === `/${tool}`)
    return other ? [{ title: other.name, path: localePath({ name: 'tools-tool', params: { tool: toolSlug(tool, locale.value) } }) }] : []
  })
  return guide ? [...others, { title: guide.title, path: localePath(`/blog${guide.path}`) }] : others
})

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

    <nav v-if="related?.length" class="mt-16 max-w-3xl" aria-labelledby="related-title">
      <h2 id="related-title" class="text-2xl font-bold">{{ t('tools.related') }}</h2>
      <ul class="mt-6 space-y-3">
        <li v-for="item in related" :key="item.path">
          <NuxtLink :to="item.path" class="font-semibold text-highlight underline underline-offset-4">{{ item.title }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </article>
</template>
