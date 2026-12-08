<script setup lang="ts">
// The opening name finder (add-free-tools D3): moves, a PGN or a FEN in, the opening's name,
// code and position out. chess.js, the reader and the opening list load on the first search.
import type { Identified, OpeningData, ReadError } from '~/utils/finder'
import FinderBoard from './FinderBoard.vue'

const { t, locale } = useI18n()
const openings = inject(toolOpeningsKey)!

const input = ref('')
const loading = ref(false)
const error = ref<ReadError | { kind: 'unavailable' } | null>(null)
const found = ref<Identified | null>(null)
const resultHeading = useTemplateRef<HTMLElement>('resultHeading')

let tools: Promise<[typeof import('~/utils/finder'), OpeningData]> | undefined

function loadTools() {
  tools ??= Promise.all([
    import('~/utils/finder'),
    $fetch<OpeningData>('/tools/openings.json'),
  ])
  return tools
}

async function search() {
  loading.value = true
  try {
    const [finder, data] = await loadTools()
    const read = finder.readLine(input.value, locale.value)
    if (read.ok) {
      found.value = finder.identify(read, data, locale.value)
      error.value = null
      await nextTick()
      resultHeading.value?.focus()
    }
    else {
      found.value = null
      error.value = read.error
    }
  }
  catch {
    tools = undefined
    found.value = null
    error.value = { kind: 'unavailable' }
  }
  finally {
    loading.value = false
  }
}

const errorText = computed(() => {
  if (!error.value) return ''
  if (error.value.kind === 'illegal') {
    return t('tools.finder.errors.illegal', { number: error.value.moveNumber, side: t(`tools.finder.${error.value.side}`), move: error.value.move })
  }
  return t(`tools.finder.errors.${error.value.kind}`)
})

const repertoire = computed(() => found.value?.repertoire ? openings.value.find(entry => entry.key === found.value!.repertoire) : undefined)
const sideToMove = computed(() => found.value?.fen.split(' ')[1] === 'w' ? 'white' : 'black')
</script>

<template>
  <div>
    <form @submit.prevent="search">
      <label for="finder-input" class="field-label">{{ t('tools.finder.label') }}</label>
      <p id="finder-hint" class="field-hint">{{ t('tools.finder.hint') }}</p>
      <textarea
        id="finder-input"
        v-model="input"
        rows="4"
        class="field-input mt-2 font-mono text-[0.9375rem]"
        :placeholder="t('tools.finder.placeholder')"
        :aria-invalid="error ? 'true' : undefined"
        :aria-describedby="error ? 'finder-hint finder-error' : 'finder-hint'"
        spellcheck="false"
        autocapitalize="off"
        autocomplete="off"
      />
      <p v-if="error" id="finder-error" class="mt-2 font-semibold text-highlight" role="alert">{{ errorText }}</p>
      <button type="submit" class="button-primary mt-4" :disabled="loading">{{ loading ? t('tools.finder.searching') : t('tools.finder.submit') }}</button>
    </form>

    <section v-if="found" class="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]" aria-labelledby="finder-result-title">
      <div>
        <h2 id="finder-result-title" ref="resultHeading" tabindex="-1" class="text-2xl font-bold focus:outline-none" :lang="found.name && !found.localName && locale !== 'en' ? 'en' : undefined">
          {{ found.name ? (found.localName ?? found.name) : t('tools.finder.unnamed') }}
        </h2>
        <dl v-if="found.name" class="mt-4 space-y-2">
          <div class="flex flex-wrap gap-x-2">
            <dt class="font-semibold">{{ t('tools.finder.eco') }}</dt>
            <dd>{{ found.eco }}</dd>
          </div>
          <div v-if="found.localName" class="flex flex-wrap gap-x-2">
            <dt class="font-semibold">{{ t('tools.finder.englishName') }}</dt>
            <dd lang="en">{{ found.name }}</dd>
          </div>
        </dl>
        <p v-else class="mt-4 text-muted">{{ t('tools.finder.unnamedText') }}</p>
        <p v-if="repertoire?.path" class="mt-6">
          {{ t('tools.finder.inRepertoire', { name: repertoire.name }) }}
          <NuxtLink :to="repertoire.path" class="font-semibold text-highlight underline underline-offset-4">{{ t('tools.finder.openPage', { name: repertoire.name }) }}</NuxtLink>
        </p>
        <p class="mt-6 text-sm text-muted">{{ t('tools.finder.source') }}</p>
      </div>
      <figure>
        <FinderBoard :fen="found.fen" :label="t('tools.finder.boardAlt', { side: t(`tools.finder.${sideToMove}`) })" />
        <figcaption class="mt-2 text-sm text-muted">{{ t('tools.finder.boardCaption', { side: t(`tools.finder.${sideToMove}`) }) }}</figcaption>
      </figure>
    </section>
  </div>
</template>
