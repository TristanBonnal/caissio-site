<script setup lang="ts">
const props = withDefaults(defineProps<{
  placement: string
  /** The key, or keys, of the ready-made repertoires the badge is about (add-opening-pages D6, add-free-tools D7). */
  content?: string | readonly string[]
  size?: 'md' | 'lg'
  trackVisibility?: boolean
  /** On a dark card: the app languages note takes a light tone. */
  onDark?: boolean
}>(), { content: undefined, size: 'md', trackVisibility: false, onDark: false })

const { t, locale } = useI18n()
const playStoreLink = usePlayStoreLink()
const badgeElement = useTemplateRef<HTMLElement>('badge')
const { trackDownloadAnchor } = useDownloadAnchors()
const showsAppLanguages = useAppLanguagesNote()

const heightPx = computed(() => (props.size === 'lg' ? 64 : 52))
const widthPx = computed(() => Math.round(heightPx.value * 646 / 250))

let stopTracking: (() => void) | undefined

onMounted(() => {
  if (props.trackVisibility && badgeElement.value) stopTracking = trackDownloadAnchor(badgeElement.value, props.placement)
})

onBeforeUnmount(() => stopTracking?.())
</script>

<template>
  <span class="inline-flex shrink-0 flex-col gap-2" :class="onDark ? 'items-center text-center' : 'items-start text-left'">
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
    <span v-if="showsAppLanguages" class="max-w-64 text-sm" :class="onDark ? 'text-[#e9d7cb]' : 'text-muted'">{{ t('cta.appLanguages') }}</span>
  </span>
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
