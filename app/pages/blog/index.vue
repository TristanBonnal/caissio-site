<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { formatDate } = useFormat()

const [{ data: articles }, { data: start }] = await Promise.all([
  useAsyncData(`blog-list-${locale.value}`, () => queryCollection(blogCollectionFor(locale.value)).order('date', 'DESC').all()),
  // Where to start, after the articles (seo-content-boost D4).
  useAsyncData(`blog-start-${locale.value}`, () => queryCollection(pageCollectionFor(locale.value)).path('/blog-start').first()),
])

const fallbackLocale = computed(() => (locale.value === 'en' ? 'fr' : 'en'))

usePageSeo({ title: t('meta.blogTitle'), description: t('meta.blogDescription') })
useSchemaOrg([defineWebPage({ '@type': 'CollectionPage' })])
</script>

<template>
  <div class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ t('blog.title') }}</h1>
    <p class="mt-4 max-w-2xl text-lg text-muted">{{ t('blog.intro') }}</p>

    <ul v-if="articles?.length" class="mt-12 grid gap-6 md:grid-cols-2">
      <li v-for="article in articles" :key="article.path" v-reveal>
        <NuxtLink :to="localePath(`/blog${article.path}`)" class="card group block h-full p-6 transition-shadow hover:shadow-[var(--shadow-raised)]">
          <NuxtImg
            v-if="article.cover"
            :src="article.cover"
            alt=""
            width="720"
            height="378"
            sizes="100vw md:50vw"
            loading="lazy"
            class="mb-5 aspect-[1200/630] w-full rounded-button object-cover"
          />
          <p class="text-sm text-muted">
            <time :datetime="article.date">{{ formatDate(article.date) }}</time>
            · {{ t('blog.readingTime', { minutes: readingMinutes(article.body) }) }}
          </p>
          <h2 class="mt-3 text-2xl leading-snug font-bold group-hover:underline group-hover:decoration-soft group-hover:underline-offset-4">{{ article.title }}</h2>
          <p class="mt-3 text-muted">{{ article.description }}</p>
        </NuxtLink>
      </li>
    </ul>
    <div v-else class="card mt-12 max-w-2xl p-6">
      <p>{{ t('blog.empty') }}</p>
      <NuxtLink :to="localePath('/blog', fallbackLocale)" class="mt-3 inline-block font-semibold text-highlight underline underline-offset-4">{{ t('blog.emptyLink') }}</NuxtLink>
    </div>

    <section v-if="articles?.length && start" data-hub-start class="mt-16 max-w-3xl">
      <ContentRenderer :value="start" class="prose-site" />
    </section>
  </div>
</template>
