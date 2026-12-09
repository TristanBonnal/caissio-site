<script setup lang="ts">
import type { Opening } from '~/utils/openings'
import { toolSlug } from '~/utils/tools'

definePageMeta({
  i18n: { paths: { 'fr': '/ouvertures/[slug]', 'en': '/openings/[slug]', 'es': '/aperturas/[slug]', 'pt-br': '/aberturas/[slug]', 'de': '/eroeffnungen/[slug]' } },
})

const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const { formatDate } = useFormat()
const slug = String(route.params.slug)

const { data: page } = await useAsyncData(`opening-${locale.value}-${slug}`, () =>
  queryCollection(openingCollectionFor(locale.value)).path(`/${slug}`).first())

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
}

const { data } = await useFetch<{ opening: Opening, labels: Record<'repertoiresTitle' | 'startersAction' | 'startersTitle', string>, appName: string }>(
  `/api/openings/${locale.value}/${page.value.key}`,
  { key: `opening-data-${locale.value}-${page.value.key}` },
)
const opening = computed(() => data.value!.opening)
provide(openingKey, opening)

const { data: translations } = await useOpeningTranslations()
const setI18nParams = useSetI18nParams()
setI18nParams(Object.fromEntries(siteLocales
  .filter(code => translations.value?.[code])
  .map(code => [code, { slug: translations.value![code]!.slice(1) }])))

// Related pages (D7) and the guide on learning an opening, in the page language.
const { data: related } = await useAsyncData(`opening-related-${locale.value}-${slug}`, async () => {
  const pages = await queryCollection(openingCollectionFor(locale.value)).select('path', 'key', 'title').all()
  return page.value!.related.flatMap((key) => {
    const relatedPage = pages.find(candidate => candidate.key === key)
    return relatedPage ? [{ title: relatedPage.title, path: localePath({ name: 'openings-slug', params: { slug: relatedPage.path.slice(1) } }) }] : []
  })
})
const { data: guide } = await useAsyncData(`opening-guide-${locale.value}`, () =>
  queryCollection(blogCollectionFor(locale.value)).where('translationKey', '=', 'guide-opening').select('path', 'title').first())

// The opening in lichess games (opening-study-data D4): the study article of the page language
// names its aggregates file; the page keeps only its own repertoire's figures.
const { data: studyArticle } = await useAsyncData(`opening-study-article-${locale.value}`, () =>
  queryCollection(blogCollectionFor(locale.value)).where('translationKey', '=', 'study-opening-depth').select('path', 'study').first())
if (!studyArticle.value?.study) throw new Error(`No opening depth study in ${locale.value}`)
const studyName = studyArticle.value.study
const { data: study } = await useAsyncData(`opening-study-${studyName}-${page.value.key}`, async () => studyForRepertoire(await loadStudy(studyName), page.value!.key))
provide(studyKey, study as Ref<Study>)
provide(studySourceKey, computed(() => ({ path: localePath(`/blog${studyArticle.value!.path}`) })))

const hubPath = localePath('openings')
const quizPath = localePath({ name: 'tools-tool', params: { tool: toolSlug('quiz', locale.value) } })
const pageUrl = `https://caissio.app${localePath({ name: 'openings-slug', params: { slug } })}`
const author = useAuthor()

useSeoMeta({
  title: page.value.title,
  description: page.value.description,
  ogTitle: page.value.title,
  ogDescription: page.value.description,
  ogType: 'article',
  ogSiteName: 'Caïssio',
  articlePublishedTime: page.value.date,
  articleModifiedTime: page.value.updated ?? page.value.date,
  twitterCard: 'summary_large_image',
})
defineOgImage('Card', { title: page.value.title, subtitle: 'caissio.app' })

useSchemaOrg([
  // FAQPage, as on the home page, so the Question items hang from the page they are read on.
  defineWebPage({ '@type': ['WebPage', 'FAQPage'] }),
  defineArticle({
    'headline': page.value.title,
    'description': page.value.description,
    'datePublished': page.value.date,
    'dateModified': page.value.updated ?? page.value.date,
    'inLanguage': locale.value === 'pt-br' ? 'pt-BR' : locale.value,
    'author': { '@id': authorId },
  }),
  author.person,
  defineBreadcrumb({
    itemListElement: [
      { name: 'Caïssio', item: localePath('/') },
      { name: t('nav.openings'), item: hubPath },
      { name: opening.value.name, item: pageUrl },
    ],
  }),
  ...page.value.faq.map(item => defineQuestion({ name: item.q, acceptedAnswer: item.a })),
])
</script>

<template>
  <article v-if="page && data" class="container-site pt-10 pb-8 sm:pt-16">
    <nav :aria-label="t('openings.breadcrumb')" class="text-sm text-muted">
      <NuxtLink :to="hubPath" class="inline-flex items-center gap-1 hover:underline">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6" /></svg>
        {{ t('openings.back') }}
      </NuxtLink>
    </nav>
    <header class="mt-6 max-w-3xl">
      <h1 class="text-3xl leading-tight font-bold sm:text-5xl">{{ page.title }}</h1>
      <p class="mt-4 text-lg text-muted">{{ page.description }}</p>
      <p class="mt-4 text-sm text-muted">
        {{ t('blog.by') }} <NuxtLink :to="author.path" rel="author" class="font-semibold text-ink underline-offset-4 hover:underline">{{ author.name }}</NuxtLink>
        · <time :datetime="page.date">{{ t('blog.published', { date: formatDate(page.date) }) }}</time>
        <template v-if="page.updated"> · {{ t('blog.updated', { date: formatDate(page.updated) }) }}</template>
      </p>
    </header>

    <section data-key-points aria-labelledby="key-points-title" class="card mt-10 max-w-3xl p-6 sm:p-8">
      <h2 id="key-points-title" class="font-display text-xl font-bold">{{ t('blog.keyPoints') }}</h2>
      <ul class="mt-4 list-disc space-y-2 pl-5 marker:text-soft">
        <li v-for="point in page.takeaways" :key="point">{{ point }}</li>
      </ul>
    </section>

    <ContentRenderer :value="page" class="prose-site mt-10" />

    <section class="prose-site mt-16" aria-labelledby="questions-title">
      <h2 id="questions-title">{{ t('openings.questions') }}</h2>
      <template v-for="item in page.faq" :key="item.q">
        <h3>{{ item.q }}</h3>
        <p>{{ item.a }}</p>
      </template>
    </section>

    <aside data-opening-cta class="card mt-16 flex max-w-3xl flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
      <div class="flex-1">
        <p class="font-display text-xl font-bold">{{ t('openings.ctaTitle', opening.chapters.length) }}</p>
        <p class="mt-2 text-muted">{{ t('openings.ctaText') }}</p>
        <p class="mt-2 text-muted">{{ t('openings.ctaPath', { repertoires: data.labels.repertoiresTitle, action: data.labels.startersAction, name: data.appName, screen: data.labels.startersTitle }) }}</p>
      </div>
      <PlayBadge :placement="openingCampaign(opening.key)" :content="opening.key" track-visibility />
    </aside>

    <nav class="mt-16 max-w-3xl" aria-labelledby="related-title">
      <h2 id="related-title" class="text-2xl font-bold">{{ t('openings.related') }}</h2>
      <ul class="mt-6 space-y-3">
        <li v-for="item in related" :key="item.path">
          <NuxtLink :to="item.path" class="font-semibold text-highlight underline underline-offset-4">{{ item.title }}</NuxtLink>
        </li>
        <li v-if="guide">
          <NuxtLink :to="localePath(`/blog${guide.path}`)" class="font-semibold text-highlight underline underline-offset-4">{{ guide.title }}</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="quizPath" class="font-semibold text-highlight underline underline-offset-4">{{ t('openings.quiz') }}</NuxtLink>
        </li>
        <li>
          <NuxtLink :to="hubPath" class="font-semibold text-highlight underline underline-offset-4">{{ t('openings.hub') }}</NuxtLink>
        </li>
      </ul>
    </nav>
  </article>
</template>
