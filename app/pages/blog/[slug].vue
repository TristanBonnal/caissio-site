<script setup lang="ts">
import type { Ref } from 'vue'
const { t, locale } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const { formatDate } = useFormat()
const slug = String(route.params.slug)

const { data: article } = await useAsyncData(`blog-${locale.value}-${slug}`, () =>
  queryCollection(blogCollectionFor(locale.value)).path(`/${slug}`).first())

if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
}

const { data: translations } = await useArticleTranslations()

const { data: otherArticles } = await useAsyncData(`blog-others-${locale.value}-${slug}`, () =>
  queryCollection(blogCollectionFor(locale.value)).where('path', '<>', `/${slug}`).order('date', 'DESC').limit(3).all())

const setI18nParams = useSetI18nParams()
setI18nParams(Object.fromEntries(siteLocales
  .filter(code => translations.value?.[code])
  .map(code => [code, { slug: translations.value![code]!.slice(1) }])))

const articleUrl = `https://caissio.app${localePath(`/blog/${slug}`)}`
const author = useAuthor()

// A study (publish-opening-depth-study D6): its aggregates feed the charts and the figures in
// the text, its CSV files are listed after the article and described as a Dataset.
const studyName = article.value.study
const { data: study } = await useAsyncData(`study-${studyName ?? 'none'}`, () => (studyName ? loadStudy(studyName) : Promise.resolve(null)))
if (studyName && !study.value) throw new Error(`No aggregates for the study ${studyName}`)
provide(studyKey, study as Ref<Study>)
// An edition lists its repertoires file only when it counts them (opening-study-data D3).
const studyFiles = computed(() => (study.value ? studyCsvNames.filter(name => name !== 'repertoires' || study.value!.repertoires).map(name => ({ name, url: studyCsvUrl(study.value!, name) })) : []))

useSeoMeta({
  title: article.value.title,
  description: article.value.description,
  ogTitle: article.value.title,
  ogDescription: article.value.description,
  ogType: 'article',
  ogSiteName: 'Caïssio',
  articlePublishedTime: article.value.date,
  articleModifiedTime: article.value.updated ?? article.value.date,
  twitterCard: 'summary_large_image',
})
defineOgImage('Card', { title: article.value.title, subtitle: 'caissio.app' })

// An article with common questions (seo-quick-wins D3) is also a FAQPage, as the opening pages.
const questions = article.value.faq ?? []

useSchemaOrg([
  ...(questions.length ? [defineWebPage({ '@type': ['WebPage', 'FAQPage'] })] : []),
  defineArticle({
    '@type': 'BlogPosting',
    'headline': article.value.title,
    'description': article.value.description,
    'datePublished': article.value.date,
    'dateModified': article.value.updated ?? article.value.date,
    'inLanguage': locale.value === 'pt-br' ? 'pt-BR' : locale.value,
    'author': { '@id': authorId },
  }),
  author.person,
  ...(study.value
    ? [{
        '@type': 'Dataset',
        '@id': `${articleUrl}#dataset`,
        'name': t('study.datasetName', { month: study.value.month }),
        'description': article.value.description,
        'url': articleUrl,
        'inLanguage': locale.value === 'pt-br' ? 'pt-BR' : locale.value,
        'license': 'https://creativecommons.org/licenses/by/4.0/',
        'creator': { '@id': authorId },
        'temporalCoverage': study.value.month,
        'isBasedOn': 'https://database.lichess.org/',
        'distribution': studyFiles.value.map(file => ({
          '@type': 'DataDownload',
          'name': t(`study.files.${file.name}`),
          'encodingFormat': 'text/csv',
          'contentUrl': `https://caissio.app${file.url}`,
        })),
      }]
    : []),
  defineBreadcrumb({
    itemListElement: [
      { name: 'Caïssio', item: localePath('/') },
      { name: t('nav.blog'), item: localePath('/blog') },
      { name: article.value.title, item: articleUrl },
    ],
  }),
  ...questions.map(item => defineQuestion({ name: item.q, acceptedAnswer: item.a })),
])
</script>

<template>
  <article v-if="article" class="container-site pt-10 pb-8 sm:pt-16">
    <nav :aria-label="t('blog.breadcrumb')" class="text-sm text-muted">
      <NuxtLink :to="localePath('/blog')" class="inline-flex items-center gap-1 hover:underline">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 6-6 6 6 6" /></svg>
        {{ t('blog.back') }}
      </NuxtLink>
    </nav>
    <header class="mt-6 max-w-3xl">
      <h1 class="text-3xl leading-tight font-bold sm:text-5xl">{{ article.title }}</h1>
      <p class="mt-4 text-lg text-muted">{{ article.description }}</p>
      <p class="mt-4 text-sm text-muted">
        {{ t('blog.by') }} <NuxtLink :to="author.path" rel="author" class="font-semibold text-ink underline-offset-4 hover:underline">{{ author.name }}</NuxtLink>
        · <time :datetime="article.date">{{ t('blog.published', { date: formatDate(article.date) }) }}</time>
        <template v-if="article.updated"> · {{ t('blog.updated', { date: formatDate(article.updated) }) }}</template>
        · {{ t('blog.readingTime', { minutes: readingMinutes(article.body) }) }}
      </p>
    </header>

    <section data-key-points aria-labelledby="key-points-title" class="card mt-10 max-w-3xl p-6 sm:p-8">
      <h2 id="key-points-title" class="font-display text-xl font-bold">{{ t('blog.keyPoints') }}</h2>
      <ul class="mt-4 list-disc space-y-2 pl-5 marker:text-soft">
        <li v-for="point in article.takeaways" :key="point">{{ point }}</li>
      </ul>
    </section>

    <ContentRenderer :value="article" class="prose-site mt-10" />

    <section v-if="study" id="data" class="card mt-12 max-w-3xl p-6 sm:p-8" aria-labelledby="data-title">
      <h2 id="data-title" class="font-display text-xl font-bold">{{ t('study.downloads') }}</h2>
      <p class="mt-3 text-muted">{{ t('study.downloadsText', { month: study.month }) }}</p>
      <ul class="mt-4 space-y-2">
        <li v-for="file in studyFiles" :key="file.name">
          <a :href="file.url" download class="font-semibold text-highlight underline underline-offset-4">{{ t(`study.files.${file.name}`) }}</a>
          <span class="text-sm text-muted"> (CSV)</span>
        </li>
      </ul>
    </section>

    <CommonQuestions v-if="questions.length" :title="t('blog.questions')" :items="questions" heading-id="questions-title" />

    <aside class="card mt-16 flex max-w-3xl flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
      <div class="flex-1">
        <p class="font-display text-xl font-bold">{{ t('blog.ctaTitle') }}</p>
        <p class="mt-2 text-muted">{{ t('blog.ctaText') }}</p>
      </div>
      <PlayBadge :placement="`blog-${slug}`" track-visibility />
    </aside>

    <section v-if="otherArticles?.length" class="mt-16 max-w-3xl" aria-labelledby="more-title">
      <h2 id="more-title" class="text-2xl font-bold">{{ t('blog.more') }}</h2>
      <ul class="mt-6 space-y-3">
        <li v-for="other in otherArticles" :key="other.path">
          <NuxtLink :to="localePath(`/blog${other.path}`)" class="font-semibold text-highlight underline underline-offset-4">{{ other.title }}</NuxtLink>
        </li>
      </ul>
    </section>
  </article>
</template>
