<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()

const { t } = useI18n()
const localePath = useLocalePath()

useSeoMeta({ title: t('meta.notFoundTitle'), robots: 'noindex, follow' })
</script>

<template>
  <NuxtLayout>
    <div class="container-site flex flex-col items-center py-24 text-center sm:py-32">
      <p class="font-display text-7xl font-bold text-highlight">{{ error.statusCode }}</p>
      <h1 class="mt-6 text-3xl font-bold sm:text-4xl">{{ t('notFound.title') }}</h1>
      <p class="mt-4 max-w-md text-lg text-muted">{{ t('notFound.text') }}</p>
      <NuxtLink :to="localePath('/')" class="button-primary mt-8">{{ t('notFound.home') }}</NuxtLink>
      <div class="mt-8">
        <PlayBadge placement="404" track-visibility />
      </div>
    </div>
  </NuxtLayout>
</template>
