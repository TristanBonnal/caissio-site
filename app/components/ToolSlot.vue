<script setup lang="ts">
// Where a tool runs (add-free-tools D1): nothing of the tool is in the prerendered HTML. Its
// code loads once the slot nears the viewport; without JavaScript, a sentence says it needs it.
import type { ToolKey } from '~/utils/tools'

defineProps<{ tool: ToolKey }>()

const { t } = useI18n()

const tools = {
  quiz: defineAsyncComponent(() => import('~/components/tools/QuizTool.vue')),
  finder: defineAsyncComponent(() => import('~/components/tools/FinderTool.vue')),
  plan: defineAsyncComponent(() => import('~/components/tools/PlanTool.vue')),
  elo: defineAsyncComponent(() => import('~/components/tools/EloTool.vue')),
}

const slot = useTemplateRef<HTMLElement>('slot')
const isNear = ref(false)
let observer: IntersectionObserver | undefined

onMounted(() => {
  if (!slot.value) return
  observer = new IntersectionObserver((entries) => {
    if (!entries.some(entry => entry.isIntersecting)) return
    isNear.value = true
    observer?.disconnect()
  }, { rootMargin: '400px 0px' })
  observer.observe(slot.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <div ref="slot" data-tool-slot class="tool-slot card p-5 sm:p-8">
    <component :is="tools[tool]" v-if="isNear" />
    <p v-else class="tool-needs-js text-muted">{{ t('tools.needsJs') }}</p>
  </div>
</template>

<style scoped>
.tool-slot {
  min-height: 16rem;
}

/* The sentence is for browsers without JavaScript; with it, the tool replaces the sentence. */
@media (scripting: enabled) {
  .tool-needs-js {
    visibility: hidden;
  }
}
</style>
