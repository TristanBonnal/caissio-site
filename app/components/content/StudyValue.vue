<script setup lang="ts">
// A number of the study inside the prose, read from its aggregates file so that the text and
// the data never disagree: :study-value{of="leaving.blitz.3.median"} (format: number, percent).
const props = withDefaults(defineProps<{ of: string, format?: 'number' | 'percent' }>(), { format: 'number' })
const { locale } = useI18n()
const study = inject(studyKey)!
const text = computed(() => {
  const value = studyValue(study.value, props.of)
  if (typeof value !== 'number') throw new Error(`The study has no number at "${props.of}"`)
  return props.format === 'percent'
    ? new Intl.NumberFormat(locale.value, { style: 'percent', maximumFractionDigits: 1 }).format(value / 100)
    : new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1 }).format(value)
})
</script>

<template>
  <span class="whitespace-nowrap">{{ text }}</span>
</template>
