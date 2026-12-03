<script setup lang="ts">
defineProps<{ icon: 'starters' | 'private' }>()

const { t } = useI18n()

const boardSquares = Array.from({ length: 64 }, (_, index) => ({
  x: index % 8,
  y: Math.floor(index / 8),
  isDark: (index % 8 + Math.floor(index / 8)) % 2 === 1,
}))

const openingChips = ['1.e4 e5 2.♘f3', '1.d4 d5 2.c4', '1.e4 c6', '1.e4 c5', '1.c4', '1.d4 ♘f6']
</script>

<template>
  <div v-if="icon === 'starters'" class="card relative mx-auto max-w-[420px] overflow-hidden p-6" aria-hidden="true">
    <div class="parallax grid grid-cols-[1fr_auto] items-center gap-6">
      <svg viewBox="0 0 8 8" class="w-full rounded-2xl" style="box-shadow: var(--shadow-raised)">
        <rect
          v-for="square in boardSquares"
          :key="`${square.x}-${square.y}`"
          :x="square.x"
          :y="square.y"
          width="1"
          height="1"
          :fill="square.isDark ? '#A56F63' : '#F3DDD0'"
        />
        <rect x="4" y="4" width="1" height="1" fill="#D99B7F" />
        <rect x="4" y="6" width="1" height="1" fill="#D99B7F" opacity="0.6" />
        <path d="M4.5 6.4v-1.6" stroke="#0F3040" stroke-width="0.16" stroke-linecap="round" />
        <path d="M4.25 5.05 4.5 4.7l.25.35" fill="none" stroke="#0F3040" stroke-width="0.16" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <div class="flex flex-col gap-2 font-display text-sm font-bold">
        <span class="pill justify-center bg-canvas px-3 py-1">6 ♔</span>
        <span class="pill justify-center bg-primary px-3 py-1 text-on-primary">6 ♚</span>
      </div>
    </div>
    <ul class="mt-6 flex flex-wrap gap-2">
      <li v-for="chip in openingChips" :key="chip" class="pill bg-canvas px-3 py-1 text-[13px]" style="border: 1px solid var(--c-line)">{{ chip }}</li>
    </ul>
  </div>

  <div v-else class="mx-auto grid max-w-[420px] grid-cols-2 gap-4" aria-hidden="true">
    <div class="card parallax flex aspect-square flex-col justify-between p-5">
      <svg viewBox="0 0 24 24" class="h-10 w-10 text-highlight" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8A15 15 0 0 0 10.2 5M5.2 12.5a10 10 0 0 1 3.5-2M18.8 12.5a10 10 0 0 0-2.3-1.6M8.6 16.1a5 5 0 0 1 6.8 0M12 20h.01M3 3l18 18" /></svg>
      <span class="font-display text-lg font-bold">{{ t('features.illustration.offline') }}</span>
    </div>
    <div class="card parallax mt-10 flex aspect-square flex-col justify-between p-5">
      <svg viewBox="0 0 24 24" class="h-10 w-10 text-highlight" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10.5" width="16" height="10.5" rx="3" /><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 15v2.5" /></svg>
      <span class="font-display text-lg font-bold">{{ t('features.illustration.noTracker') }}</span>
    </div>
    <div class="card parallax -mt-6 flex aspect-square flex-col justify-between p-5">
      <svg viewBox="0 0 24 24" class="h-10 w-10 text-highlight" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M10.5 18.5h3" /></svg>
      <span class="font-display text-lg font-bold">{{ t('features.illustration.onDevice') }}</span>
    </div>
    <div class="card parallax mt-4 flex aspect-square flex-col justify-between bg-primary p-5 text-on-primary">
      <svg viewBox="0 0 24 24" class="h-10 w-10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m8.8 12 2.2 2.2 4.2-4.4" /></svg>
      <span class="font-display text-lg font-bold">{{ t('features.illustration.noAds') }}</span>
    </div>
  </div>
</template>
