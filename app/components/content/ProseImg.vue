<script setup lang="ts">
// Markdown images. Board diagrams are SVG files that embed their own WebP pieces
// (design D2 of add-guide-articles): served as they are, since the image optimiser
// would only copy them once per density. Other images keep NuxtImg.
const props = defineProps<{ src: string, alt?: string, width?: string | number, height?: string | number }>()
const isSvg = computed(() => props.src.split('?')[0]!.endsWith('.svg'))
</script>

<template>
  <img v-if="isSvg" :src="src" :alt="alt" :width="width" :height="height" decoding="async">
  <NuxtImg v-else :src="src" :alt="alt" :width="width" :height="height" />
</template>
