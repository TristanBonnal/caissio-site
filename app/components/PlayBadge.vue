<script setup lang="ts">
const props = withDefaults(defineProps<{
  placement: string
  /** The key, or keys, of the ready-made repertoires the badge is about (add-opening-pages D6, add-free-tools D7). */
  content?: string | readonly string[]
  size?: 'md' | 'lg'
  trackVisibility?: boolean
}>(), { content: undefined, size: 'md', trackVisibility: false })

const { t, locale } = useI18n()
const playStoreLink = usePlayStoreLink()
const badgeElement = useTemplateRef<HTMLElement>('badge')
const { trackDownloadAnchor } = useDownloadAnchors()

const heightPx = computed(() => (props.size === 'lg' ? 64 : 52))
const widthPx = computed(() => Math.round(heightPx.value * 646 / 250))

let stopTracking: (() => void) | undefined

onMounted(() => {
  if (props.trackVisibility && badgeElement.value) stopTracking = trackDownloadAnchor(badgeElement.value, props.placement)
})

onBeforeUnmount(() => stopTracking?.())
</script>

<template>
  <a
    ref="badge"
    :href="playStoreLink(placement, content)"
    class="play-badge inline-block shrink-0 rounded-xl"
    :style="{ width: `${widthPx}px` }"
  >
    <NuxtImg
      :src="`/badges/google-play-${locale}.png`"
      :alt="t('cta.badgeAlt')"
      :width="widthPx"
      :height="heightPx"
      :sizes="`${widthPx}px`"
      densities="x1 x2"
      format="webp"
      class="block h-auto w-full"
    />
  </a>
</template>

<style scoped>
.play-badge {
  transition: transform 180ms var(--ease-out-soft);
}

@media (hover: hover) and (pointer: fine) {
  .play-badge:hover {
    transform: translateY(-2px);
  }
}

.play-badge:active {
  transform: translateY(1px);
}
</style>
