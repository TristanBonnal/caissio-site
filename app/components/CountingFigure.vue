<script setup lang="ts">
const props = withDefaults(defineProps<{ value: string, from?: number, autoplay?: boolean }>(), { from: undefined, autoplay: true })

const parsedValue = computed(() => {
  const match = /^(\d+)(.*)$/.exec(props.value)
  if (!match) return null
  return { number: Number(match[1]), digitCount: match[1]!.length, suffix: match[2] ?? '' }
})

const figureElement = useTemplateRef<HTMLElement>('figure')
const displayedNumber = ref(parsedValue.value?.number ?? 0)

const startNumber = computed(() => props.from ?? ((parsedValue.value?.number ?? 0) > 0 ? 0 : 9))
const { play } = useProgressTween((progress) => {
  const target = parsedValue.value
  if (target) displayedNumber.value = Math.round(startNumber.value + (target.number - startNumber.value) * progress)
})

if (props.autoplay) useEnterFromBelow(figureElement, play)

defineExpose({ play })
</script>

<template>
  <span ref="figure">
    <template v-if="parsedValue">
      <span class="sr-only">{{ value }}</span>
      <span aria-hidden="true"><span class="counting-digits" :style="{ minWidth: `${parsedValue.digitCount}ch` }">{{ displayedNumber }}</span>{{ parsedValue.suffix }}</span>
    </template>
    <template v-else>{{ value }}</template>
  </span>
</template>

<style scoped>
.counting-digits {
  display: inline-block;
  font-variant-numeric: tabular-nums;
}
</style>
