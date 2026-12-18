<script setup lang="ts">
// The home page's ready-made repertoires, by side, each linking to its opening page once
// written in the page language, then a link to the openings hub (landing-page spec).
const { t } = useI18n()
const localePath = useLocalePath()
const openings = await usePublishedOpenings()
const sides = computed(() => (['white', 'black'] as const).map(side => ({
  side,
  label: t(`features.items.starters.${side}`),
  entries: openings.value.filter(entry => entry.side === side),
})))
const messageList = useMessageList()
const traps = computed(() => messageList('features.items.starters.traps').join(', '))
</script>

<template>
  <ul class="mt-6 space-y-3">
    <li v-for="{ side, label, entries } in sides" :key="side" class="flex gap-3">
      <svg aria-hidden="true" viewBox="0 0 24 24" class="mt-1 h-5 w-5 shrink-0 text-highlight" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7" /></svg>
      <span>
        {{ label }}
        <template v-for="(entry, index) in entries" :key="entry.key">
          <template v-if="index">, </template>
          <NuxtLink v-if="entry.path" :to="entry.path" class="underline decoration-soft underline-offset-4 hover:text-highlight">{{ entry.name }}</NuxtLink>
          <template v-else>{{ entry.name }}</template>
        </template>
      </span>
    </li>
    <li class="flex gap-3">
      <svg aria-hidden="true" viewBox="0 0 24 24" class="mt-1 h-5 w-5 shrink-0 text-highlight" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4.5 4.5L19 7" /></svg>
      <span>{{ t('features.items.starters.trapsLabel') }} {{ traps }}</span>
    </li>
  </ul>
  <p class="mt-6">
    <NuxtLink :to="localePath('openings')" class="font-semibold text-highlight underline underline-offset-4">{{ t('features.items.starters.hubLink') }}</NuxtLink>
  </p>
</template>
