<script setup lang="ts">
const { t, tm, rt } = useI18n()
const items = computed(() => (tm('trust.items') as Array<{ value: unknown, label: unknown }>).map(item => ({
  value: rt(item.value as Parameters<typeof rt>[0]),
  label: rt(item.label as Parameters<typeof rt>[0]),
})))
</script>

<template>
  <section :aria-label="t('trust.label')" class="container-site">
    <ul class="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      <li
        v-for="(item, index) in items"
        :key="item.value"
        v-reveal="index * 40"
        class="card flex flex-col gap-1 px-5 py-4"
        :class="{ 'col-span-2 sm:col-span-1': index === items.length - 1 }"
      >
        <CountingFigure :value="item.value" class="font-display text-2xl font-bold" />
        <span class="text-sm leading-snug text-muted">{{ item.label }}</span>
      </li>
    </ul>
  </section>
</template>
