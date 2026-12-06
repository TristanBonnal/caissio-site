<script setup lang="ts">
// One chart of the study (D5): the SVG drawn at build time from the aggregates, its title and
// finding as its accessible name, then the table of the numbers it shows.
// ::study-chart{chart="leaving" title="…" alt="…"}
import { leavingChart, leaverScoreChart, openingsChart, type ChartLabels } from '~/utils/studyCharts'

const props = defineProps<{ chart: 'leaving' | 'leaverScore' | 'openings', title: string, alt: string }>()
const { t, te, tm, rt, locale } = useI18n()
const study = inject(studyKey)!
const speeds = ['blitz', 'rapid', 'classical'] as const
const bands = computed(() => (tm('study.bands') as unknown[]).map(band => rt(band as never)))
const openingName = (name: string) => {
  const key = `study.openings.${name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '')}`
  return te(key) ? t(key) : name
}
const number = (value: number) => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1 }).format(value)
const percent = (value: number) => new Intl.NumberFormat(locale.value, { style: 'percent', maximumFractionDigits: 1 }).format(value / 100)

const svg = computed(() => {
  const labels: ChartLabels = {
    locale: locale.value,
    title: props.title,
    description: props.alt,
    speeds: { blitz: t('study.speeds.blitz'), rapid: t('study.speeds.rapid'), classical: t('study.speeds.classical') },
    bands: (tm('study.bandsShort') as unknown[]).map(band => rt(band as never)),
    ratingAxis: t('study.ratingAxis'),
    moveAxis: t('study.moveAxis'),
    scoreAxis: t('study.scoreAxis'),
    shareAxis: t('study.shareAxis'),
    opening: openingName,
  }
  const draw = { leaving: leavingChart, leaverScore: leaverScoreChart, openings: openingsChart }[props.chart]
  return draw(study.value, labels)
})
</script>

<template>
  <figure class="study-chart">
    <!-- eslint-disable-next-line vue/no-v-html -- SVG built from the study's own aggregates, text escaped -->
    <div class="study-chart-svg" v-html="svg" />
    <table>
      <caption class="caption">{{ t('study.tableCaption') }}</caption>
      <template v-if="chart === 'leaving'">
        <thead>
          <tr>
            <th scope="col">{{ t('study.band') }}</th>
            <th v-for="speed in speeds" :key="speed" scope="col">{{ t('study.medianMove', { speed: t(`study.speeds.${speed}`) }) }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(band, index) in bands" :key="band">
            <th scope="row">{{ band }}</th>
            <td v-for="speed in speeds" :key="speed">
              <template v-if="study.leaving[speed][index]?.tooFew">{{ t('study.tooFew') }}</template>
              <template v-else>{{ study.leaving[speed][index]?.median }} ({{ study.leaving[speed][index]?.q1 }}–{{ study.leaving[speed][index]?.q3 }})</template>
            </td>
          </tr>
        </tbody>
      </template>
      <template v-else-if="chart === 'leaverScore'">
        <thead>
          <tr>
            <th scope="col">{{ t('study.band') }}</th>
            <th scope="col">{{ t('study.games') }}</th>
            <th scope="col">{{ t('study.score') }}</th>
            <th scope="col">{{ t('study.interval') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(cell, index) in study.leaverScore.all" :key="cell.band">
            <th scope="row">{{ bands[index] }}</th>
            <td>{{ number(cell.n) }}</td>
            <td v-if="cell.tooFew" colspan="2">{{ t('study.tooFew') }}</td>
            <template v-else>
              <td>{{ percent(cell.score!) }}</td>
              <td>{{ percent(cell.low!) }}–{{ percent(cell.high!) }}</td>
            </template>
          </tr>
        </tbody>
      </template>
      <template v-else>
        <thead>
          <tr>
            <th scope="col">{{ t('study.band') }}</th>
            <th scope="col">{{ t('study.mostPlayed') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(cell, index) in study.openings" :key="cell.band">
            <th scope="row">{{ bands[index] }}</th>
            <td v-if="cell.tooFew || !cell.top.length">{{ t('study.tooFew') }}</td>
            <td v-else>
              <ol class="study-openings">
                <li v-for="family in cell.top.slice(0, 5)" :key="family.name">{{ openingName(family.name) }} ({{ percent(family.share) }}, {{ percent(family.whiteScore) }})</li>
              </ol>
            </td>
          </tr>
        </tbody>
      </template>
    </table>
  </figure>
</template>

<style scoped>
.study-chart-svg :deep(svg) {
  width: 100%;
  max-width: 34rem;
  height: auto;
}

.study-openings {
  margin: 0;
  padding-left: 1.2em;
  list-style: decimal;
}
</style>
