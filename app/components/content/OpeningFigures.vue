<script setup lang="ts">
// The opening in lichess games (opening-study-data D4): the opening depth study's figures for
// this page's repertoire, after its chapters. The written sentences come in the slot, their
// numbers read from the same aggregates with :study-value.
// ::opening-figures
// Two or three sentences.
// ::
import { definingMoves } from '~/utils/defining-moves'
import { repertoireChart, type ChartLabels } from '~/utils/studyCharts'

const { t, tm, rt, locale } = useI18n()
const opening = inject(openingKey)!
const study = inject(studyKey)!
const source = inject(studySourceKey)!

const figures = computed(() => {
  const found = study.value.repertoires?.[opening.value.key]
  if (!found) throw new Error(`The study has no figures for the repertoire "${opening.value.key}"`)
  return found
})
const line = computed(() => formatLine((definingMoves[opening.value.key] ?? '').split(' ').filter(Boolean), { locale: locale.value }))
const bands = computed(() => (tm('study.bands') as unknown[]).map(band => rt(band as never)))
const number = (value: number) => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1 }).format(value)
const percent = (value: number) => new Intl.NumberFormat(locale.value, { style: 'percent', maximumFractionDigits: 1 }).format(value / 100)
const month = computed(() => {
  const [year, monthNumber] = study.value.month.split('-').map(Number)
  return new Intl.DateTimeFormat(locale.value, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(year!, monthNumber! - 1, 1)))
})
const side = computed(() => t(figures.value.side === 'white' ? 'openings.figures.white' : 'openings.figures.black'))
const csvUrl = computed(() => studyCsvUrl(study.value, 'repertoires'))

const svg = computed(() => {
  const reported = figures.value.bands.map((cell, index) => ({ cell, index })).filter(({ cell }) => !cell.tooFew)
  const first = reported[0]
  const last = reported.at(-1)
  const title = t('openings.figures.chartTitle', { line: line.value })
  const description = first && last
    ? t('openings.figures.chartAlt', { line: line.value, first: percent(first.cell.share!), firstBand: bands.value[first.index], last: percent(last.cell.share!), lastBand: bands.value[last.index] })
    : title
  const labels: ChartLabels = {
    locale: locale.value,
    title,
    description,
    speeds: { blitz: t('study.speeds.blitz'), rapid: t('study.speeds.rapid'), classical: t('study.speeds.classical') },
    bands: (tm('study.bandsShort') as unknown[]).map(band => rt(band as never)),
    ratingAxis: t('study.ratingAxis'),
    moveAxis: t('study.moveAxis'),
    scoreAxis: t('study.scoreAxis'),
    shareAxis: t('study.shareAxis'),
    opening: name => name,
  }
  return repertoireChart(study.value, opening.value.key, labels)
})
</script>

<template>
  <section data-opening-figures aria-labelledby="figures-title" class="opening-figures">
    <h2 id="figures-title">{{ t('openings.figures.title', { opening: opening.name }) }}</h2>
    <p class="caption">{{ t('openings.figures.position', { line }) }}</p>
    <slot />
    <figure class="study-chart">
      <!-- eslint-disable-next-line vue/no-v-html -- SVG built from the study's own aggregates, text escaped -->
      <div class="study-chart-svg" v-html="svg" />
      <table>
        <caption class="caption">{{ t('study.tableCaption') }}</caption>
        <thead>
          <tr>
            <th scope="col">{{ t('openings.figures.band') }}</th>
            <th scope="col">{{ t('study.games') }}</th>
            <th scope="col">{{ t('openings.figures.share') }}</th>
            <th scope="col">{{ t('openings.figures.score', { side }) }}</th>
            <th scope="col">{{ t('openings.figures.exit') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(cell, index) in figures.bands" :key="cell.band">
            <th scope="row">{{ bands[index] }}</th>
            <td>{{ number(cell.n) }}</td>
            <td v-if="cell.tooFew" colspan="3">{{ t('study.tooFew') }}</td>
            <template v-else>
              <td>{{ percent(cell.share!) }}</td>
              <td>{{ percent(cell.score!) }}</td>
              <td>{{ cell.median }}</td>
            </template>
          </tr>
        </tbody>
      </table>
    </figure>
    <p class="caption">
      {{ t('openings.figures.source', { month }) }}
      <NuxtLink :to="`${source.path}#${t('openings.figures.methodsAnchor')}`">{{ t('openings.figures.methods') }}</NuxtLink>
      ·
      <a :href="csvUrl" download>{{ t('openings.figures.csv') }}</a>
    </p>
  </section>
</template>

<style scoped>
.study-chart-svg :deep(svg) {
  width: 100%;
  max-width: 34rem;
  height: auto;
}

/* Five columns fit a 375 px screen with tighter cells and hyphenated headers. */
@media (max-width: 639px) {
  .opening-figures table {
    font-size: 0.875rem;
  }

  .opening-figures th,
  .opening-figures td {
    padding-inline: 0.35em;
  }

  .opening-figures th {
    hyphens: auto;
  }
}
</style>
