<script setup lang="ts">
// One chapter of an opening page (add-opening-pages D2): what the app's repertoire holds for
// it (name, main line, diagram, notes, side lines), then the written paragraph in the slot.
const props = defineProps<{ id: string }>()

const { t } = useI18n()
const opening = inject(openingKey)!
const chapter = computed(() => {
  const found = opening.value.chapters.find(candidate => candidate.key === props.id)
  if (!found) throw new Error(`No chapter "${props.id}" in the ${opening.value.key} repertoire`)
  return found
})
const alt = computed(() => {
  const { diagram, name } = chapter.value
  if (!diagram.move) return t('openings.diagramAltStart', { opening: opening.value.name, chapter: name })
  return t('openings.diagramAlt', {
    opening: opening.value.name,
    chapter: name,
    move: diagram.move,
    side: t(diagram.toMove === 'white' ? 'openings.whiteToMove' : 'openings.blackToMove'),
  })
})
</script>

<template>
  <section :aria-labelledby="`chapter-${chapter.key}`" class="opening-chapter">
    <h2 :id="`chapter-${chapter.key}`">{{ chapter.name }}</h2>
    <p><strong>{{ t('openings.mainLine') }}</strong> <span class="moves">{{ chapter.mainLine }}</span></p>
    <figure>
      <img :src="chapter.diagram.src" :alt="alt" width="576" height="576" loading="lazy" decoding="async">
      <figcaption v-if="chapter.diagram.move">{{ t('openings.diagramCaption', { move: chapter.diagram.move }) }}</figcaption>
    </figure>
    <template v-if="chapter.notes.length">
      <h3>{{ t('openings.notes') }}</h3>
      <ul>
        <li v-for="note in chapter.notes" :key="note.move + note.text"><span class="moves font-semibold">{{ note.move }}</span> {{ note.text }}</li>
      </ul>
    </template>
    <template v-if="chapter.sideLines.length">
      <h3>{{ t('openings.sideLines') }}</h3>
      <ul>
        <li v-for="line in chapter.sideLines" :key="line" class="moves">{{ line }}</li>
      </ul>
    </template>
    <slot />
  </section>
</template>

<style scoped>
.moves {
  font-variant-numeric: tabular-nums;
}

figure img {
  width: 100%;
  max-width: 28rem;
  height: auto;
}

figcaption {
  margin-top: 0.5em;
}
</style>
