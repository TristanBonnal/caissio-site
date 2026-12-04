<script setup lang="ts">
// Where a form sent without JavaScript lands (design D5 of add-feedback-form): the service
// answers its post with a redirect here.
const { t } = useI18n()
const localePath = useLocalePath()

usePageSeo({ title: t('meta.feedbackThanksTitle'), description: t('meta.feedbackThanksDescription'), noIndex: true })
</script>

<template>
  <div class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ t('feedback.thanksTitle') }}</h1>
    <p class="mt-4 max-w-2xl text-lg text-muted">{{ t('feedback.thanksText') }}</p>
    <NuxtLink :to="localePath('/')" class="button-primary mt-8">{{ t('feedback.thanksBack') }}</NuxtLink>
  </div>
</template>
