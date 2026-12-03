<script setup lang="ts">
import type { ScreenName } from '~/utils/siteContent'
import { fallbackScreenLocale, screenLocales, screenSizes } from '~/utils/siteContent'

const props = withDefaults(defineProps<{
  name: ScreenName
  alt: string
  sizes?: string
  priority?: boolean
}>(), { sizes: '72vw lg:320px', priority: false })

const { locale } = useI18n()

const screenLocale = computed(() => (screenLocales[locale.value]?.includes(props.name) ? locale.value : fallbackScreenLocale))
const size = computed(() => screenSizes[props.name])
</script>

<template>
  <NuxtPicture
    :src="`/screens/${screenLocale}/${name}.png`"
    :alt="alt"
    :width="size.width"
    :height="size.height"
    :sizes="sizes"
    format="avif,webp"
    legacy-format="png"
    :loading="priority ? 'eager' : 'lazy'"
    :preload="priority ? { fetchPriority: 'high' } : undefined"
    :img-attrs="{ alt, decoding: priority ? 'sync' : 'async', fetchpriority: priority ? 'high' : undefined, class: 'block h-auto w-full' }"
  />
</template>
