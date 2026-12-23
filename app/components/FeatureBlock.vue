<script setup lang="ts">
import type { Feature } from '~/utils/siteContent'
import { isGuidedFeature } from '~/utils/siteContent'

const props = defineProps<{
  feature: Feature
  reversed: boolean
}>()

const { t, te } = useI18n()
const messageList = useMessageList()
const key = computed(() => `features.items.${props.feature.id}`)
const bullets = computed(() => messageList(`${key.value}.bullets`))
const hasProBullet = computed(() => props.feature.proBulletIndexes.length > 0)
const alt = computed(() => (te(`${key.value}.alt`) ? t(`${key.value}.alt`) : ''))
</script>

<template>
  <article class="grid items-center gap-10 md:grid-cols-2 lg:gap-20" :aria-labelledby="`feature-${feature.id}`">
    <div v-reveal class="feature-copy" :class="{ 'md:order-2': reversed }">
      <p class="eyebrow flex items-center gap-2">
        {{ t(`${key}.kicker`) }}
        <span v-if="hasProBullet" class="pill normal-case">{{ t('features.proTag') }}</span>
      </p>
      <h3 :id="`feature-${feature.id}`" class="mt-3 text-[1.75rem] leading-tight font-bold sm:text-4xl">
        {{ t(`${key}.title`) }}
      </h3>
      <p class="mt-4 text-lg text-muted">{{ t(`${key}.text`) }}</p>
      <StarterLinks v-if="feature.id === 'starters'" />
      <ul v-else class="mt-6 space-y-3">
        <li v-for="(bullet, index) in bullets" :key="bullet" class="flex gap-3">
          <svg aria-hidden="true" viewBox="0 0 24 24" class="mt-1 h-5 w-5 shrink-0 text-highlight" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path class="drawn-check" pathLength="1" :style="{ '--check-index': index }" d="m5 12 4.5 4.5L19 7" /></svg>
          <span>
            {{ bullet }}
            <span v-if="feature.proBulletIndexes.includes(index)" class="pill ml-1 align-[2px]">{{ t('features.proTag') }}</span>
          </span>
        </li>
      </ul>
      <GuideSentence v-if="isGuidedFeature(feature.id)" :feature-id="feature.id" />
    </div>

    <div v-reveal="120" class="feature-visual relative" :class="{ 'md:order-1': reversed }">
      <div class="visual-backdrop parallax" :class="{ 'visual-backdrop-wide': feature.visual.kind === 'wide' }" aria-hidden="true" />
      <div v-if="feature.visual.kind === 'phone'" class="mx-auto w-full max-w-[280px] sm:max-w-[300px]">
        <PhoneFrame>
          <AppScreen :name="feature.visual.screen" :alt="alt" sizes="280px sm:300px" />
        </PhoneFrame>
      </div>
      <div v-else-if="feature.visual.kind === 'wide'" class="card overflow-hidden p-0">
        <AppScreen :name="feature.visual.screen" :alt="alt" sizes="340px sm:560px" />
      </div>
      <FeatureIllustration v-else :icon="feature.visual.icon" />
    </div>
  </article>
</template>

<style scoped>
.visual-backdrop {
  position: absolute;
  inset: 8% 4%;
  z-index: -1;
  border-radius: 46% 54% 42% 58% / 56% 44% 56% 44%;
  background:
    radial-gradient(closest-side, var(--c-glow), transparent),
    color-mix(in srgb, var(--c-surface) 55%, transparent);
}

.visual-backdrop-wide {
  inset: -10% 10%;
}
</style>
