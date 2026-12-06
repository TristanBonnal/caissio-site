<script setup lang="ts">
// The Elo calculator (add-free-tools D5): a rating, a K factor and games in; each game's
// expected score and change, then the total, the new rating and the performance, by the FIDE
// Rating Regulations. State in the URL.
import { eloQuery, kChoices, kFactor, parseEloQuery, performanceRating, ratingRange, ratingResult, scoreChoices, type Game } from '~/utils/elo'

const { t, locale } = useI18n()
const { initial, write } = useQueryState()

const start = parseEloQuery(initial) ?? { rating: 1800, k: 20, games: [{ opponent: 1800, score: 1 }] }
const rating = ref<number | ''>(start.rating)
const k = ref(start.k)
const games = ref<{ id: number, opponent: number | '', score: number }[]>(start.games.map((game, id) => ({ id, ...game })))
let nextId = games.value.length

const conditions = reactive({ fewerThan30Games: false, under18: false, reached2400: false })
const showHelp = ref(false)

const isRating = (value: number | '') => typeof value === 'number' && Number.isInteger(value) && value >= ratingRange.min && value <= ratingRange.max
const validGames = computed(() => games.value.filter(game => isRating(game.opponent)) as unknown as Game[])
const result = computed(() => isRating(rating.value) && validGames.value.length
  ? ratingResult({ rating: rating.value as number, k: k.value, games: validGames.value })
  : null)
const performance = computed(() => performanceRating(validGames.value))

watch([rating, k, games], () => {
  if (isRating(rating.value)) write(eloQuery({ rating: rating.value as number, k: k.value, games: validGames.value }))
}, { deep: true })

function applyConditions() {
  if (isRating(rating.value)) k.value = kFactor({ rating: rating.value as number, ...conditions })
}

watch(conditions, applyConditions)

function addGame() {
  games.value.push({ id: nextId++, opponent: '', score: 1 })
  nextTick(() => document.getElementById(`elo-opponent-${nextId - 1}`)?.focus())
}

function removeGame(id: number) {
  games.value = games.value.filter(game => game.id !== id)
}

const decimal = computed(() => new Intl.NumberFormat(locale.value, { minimumFractionDigits: 2, maximumFractionDigits: 2 }))
const signed = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1, signDisplay: 'exceptZero' }))
const scoreFormat = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1 }))
</script>

<template>
  <div>
    <form class="space-y-8" @submit.prevent>
      <div class="max-w-xs">
        <label for="elo-rating" class="field-label">{{ t('tools.elo.ratingLabel') }}</label>
        <p id="elo-rating-hint" class="field-hint">{{ t('tools.elo.ratingHint', ratingRange) }}</p>
        <input
          id="elo-rating"
          v-model.number="rating"
          type="number"
          inputmode="numeric"
          :min="ratingRange.min"
          :max="ratingRange.max"
          step="1"
          class="field-input mt-2"
          aria-describedby="elo-rating-hint"
          :aria-invalid="isRating(rating) ? undefined : 'true'"
        >
      </div>

      <fieldset>
        <legend class="field-label">{{ t('tools.elo.kLabel') }}</legend>
        <div class="mt-3 flex flex-wrap gap-2.5">
          <label v-for="choice in kChoices" :key="choice" class="field-choice">
            <input v-model.number="k" type="radio" name="elo-k" :value="choice">
            <span>K = {{ choice }}</span>
          </label>
        </div>
        <ul class="field-hint mt-3 list-disc space-y-1 pl-5">
          <li v-for="choice in kChoices" :key="choice">{{ t(`tools.elo.kRules.k${choice}`) }}</li>
        </ul>
        <button type="button" class="mt-3 font-semibold text-highlight underline underline-offset-4" :aria-expanded="showHelp" aria-controls="elo-k-help" @click="showHelp = !showHelp">
          {{ t('tools.elo.kHelp') }}
        </button>
        <div v-show="showHelp" id="elo-k-help" class="mt-3 space-y-2">
          <label v-for="condition in (['fewerThan30Games', 'under18', 'reached2400'] as const)" :key="condition" class="flex min-h-11 items-center gap-3">
            <input v-model="conditions[condition]" type="checkbox" class="h-[1.125rem] w-[1.125rem] accent-[var(--c-primary)]">
            <span>{{ t(`tools.elo.conditions.${condition}`) }}</span>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend class="field-label">{{ t('tools.elo.gamesLabel') }}</legend>
        <ol class="mt-3 space-y-3">
          <li v-for="(game, index) in games" :key="game.id" class="flex flex-wrap items-end gap-3">
            <div class="w-36">
              <label :for="`elo-opponent-${game.id}`" class="text-sm font-semibold">{{ t('tools.elo.opponentLabel', { number: index + 1 }) }}</label>
              <input
                :id="`elo-opponent-${game.id}`"
                v-model.number="game.opponent"
                type="number"
                inputmode="numeric"
                :min="ratingRange.min"
                :max="ratingRange.max"
                step="1"
                class="field-input mt-1"
                :aria-invalid="game.opponent === '' || isRating(game.opponent) ? undefined : 'true'"
              >
            </div>
            <div class="w-36">
              <label :for="`elo-score-${game.id}`" class="text-sm font-semibold">{{ t('tools.elo.resultLabel', { number: index + 1 }) }}</label>
              <select :id="`elo-score-${game.id}`" v-model.number="game.score" class="field-input mt-1">
                <option v-for="score in scoreChoices" :key="score" :value="score">{{ t(`tools.elo.results.${score === 1 ? 'win' : score === 0 ? 'loss' : 'draw'}`) }}</option>
              </select>
            </div>
            <button type="button" class="button-quiet" :aria-label="t('tools.elo.removeGame', { number: index + 1 })" @click="removeGame(game.id)">
              <svg aria-hidden="true" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </li>
        </ol>
        <button type="button" class="button-quiet mt-4" @click="addGame">{{ t('tools.elo.addGame') }}</button>
      </fieldset>
    </form>

    <section class="mt-10 border-t border-line pt-8" aria-labelledby="elo-result-title" aria-live="polite">
      <h2 id="elo-result-title" class="text-2xl font-bold">{{ t('tools.elo.resultTitle') }}</h2>
      <p v-if="!result" class="mt-4 text-muted">{{ t('tools.elo.incomplete', ratingRange) }}</p>
      <template v-else>
        <dl class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div class="rounded-button bg-surface/60 p-4">
            <dt class="text-sm text-muted">{{ t('tools.elo.change') }}</dt>
            <dd class="font-display text-2xl font-bold">{{ signed.format(result.change) }}</dd>
          </div>
          <div class="rounded-button bg-surface/60 p-4">
            <dt class="text-sm text-muted">{{ t('tools.elo.newRating') }}</dt>
            <dd class="font-display text-2xl font-bold">{{ result.newRating }}</dd>
          </div>
          <div class="rounded-button bg-surface/60 p-4">
            <dt class="text-sm text-muted">{{ t('tools.elo.score') }}</dt>
            <dd class="font-display text-2xl font-bold">{{ scoreFormat.format(result.score) }} / {{ result.games.length }}</dd>
          </div>
          <div class="rounded-button bg-surface/60 p-4">
            <dt class="text-sm text-muted">{{ t('tools.elo.performance') }}</dt>
            <dd class="font-display text-2xl font-bold">{{ performance }}</dd>
          </div>
        </dl>
        <p v-if="result.k !== k" class="mt-4">{{ t('tools.elo.kLowered', { k: result.k, from: k, games: result.games.length }) }}</p>
        <div class="mt-6 overflow-x-auto">
          <table class="elo-table w-full text-left text-sm sm:text-base">
            <caption class="sr-only">{{ t('tools.elo.tableCaption') }}</caption>
            <thead>
              <tr>
                <th scope="col">{{ t('tools.elo.opponent') }}</th>
                <th scope="col">{{ t('tools.elo.result') }}</th>
                <th scope="col" class="text-right">{{ t('tools.elo.expected') }}</th>
                <th scope="col" class="text-right">{{ t('tools.elo.gameChange') }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(game, index) in result.games" :key="index">
                <td>{{ game.opponent }}</td>
                <td>{{ t(`tools.elo.results.${game.score === 1 ? 'win' : game.score === 0 ? 'loss' : 'draw'}`) }}</td>
                <td class="text-right">{{ decimal.format(game.expected) }}</td>
                <td class="text-right">{{ signed.format(game.change) }}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colspan="2">{{ t('tools.elo.total') }}</th>
                <td class="text-right">{{ decimal.format(result.expected) }}</td>
                <td class="text-right">{{ signed.format(result.change) }}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p class="mt-4 text-sm text-muted">{{ t('tools.elo.source') }}</p>
        <p class="mt-2 text-sm text-muted">{{ t('tools.elo.share') }}</p>
      </template>
    </section>
  </div>
</template>

<style scoped>
.elo-table th,
.elo-table td {
  padding: 0.625rem 0.75rem 0.625rem 0;
  border-bottom: 1px solid var(--c-line);
}

.elo-table thead th {
  font-family: var(--font-display);
  font-size: 0.875rem;
  color: var(--color-muted);
}

.elo-table tfoot th,
.elo-table tfoot td {
  font-weight: 700;
  border-bottom: 0;
}
</style>
