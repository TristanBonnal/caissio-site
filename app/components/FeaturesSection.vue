<script setup lang="ts">
import { features } from '~/utils/siteContent'

const { t } = useI18n()
</script>

<template>
  <section id="features" class="container-site pt-24 sm:pt-32" aria-labelledby="features-title">
    <div v-reveal class="mx-auto max-w-2xl text-center">
      <h2 id="features-title" class="text-3xl font-bold sm:text-[2.6rem] sm:leading-tight">{{ t('features.title') }}</h2>
      <p class="mt-4 text-lg text-muted">{{ t('features.subtitle') }}</p>
    </div>
    <div class="mt-16 space-y-24 sm:mt-24 sm:space-y-32">
      <FeatureBlock v-for="(feature, index) in features" :key="feature.id" :feature="feature" :reversed="index % 2 === 1" />
    </div>
  </section>
</template>
