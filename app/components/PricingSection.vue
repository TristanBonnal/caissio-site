<script setup lang="ts">
import { comparisonRows } from '~/utils/siteContent'
import type { PlanCell } from '~/utils/siteContent'

const { t } = useI18n()
const { pricing } = useAppConfig()
const { formatPrice } = useFormat()
const playStoreLink = usePlayStoreLink()
const showsAppLanguages = useAppLanguagesNote()

const plans = computed(() => [
  {
    id: 'yearly',
    name: t('pricing.yearly'),
    price: formatPrice(pricing.yearly),
    period: t('pricing.perYear'),
    detail: t('pricing.monthlyEquivalent', { price: formatPrice(Math.floor(pricing.yearly / 12 * 100) / 100) }),
    isHighlighted: true,
  },
  { id: 'monthly', name: t('pricing.monthly'), price: formatPrice(pricing.monthly), period: t('pricing.perMonth'), detail: '', isHighlighted: false },
  { id: 'lifetime', name: t('pricing.lifetime'), price: formatPrice(pricing.lifetime), period: t('pricing.once'), detail: '', isHighlighted: false },
])

function cellLabel(rowId: string, column: 'free' | 'pro', cell: PlanCell) {
  if (cell === 'text') return t(`pricing.rows.${rowId}.${column}`)
  return cell === 'included' ? t('pricing.included') : t('pricing.notIncluded')
}
</script>

<template>
  <section id="pricing" class="container-site pt-28 sm:pt-36" aria-labelledby="pricing-title">
    <div v-reveal class="mx-auto max-w-2xl text-center">
      <h2 id="pricing-title" class="text-3xl font-bold sm:text-[2.6rem] sm:leading-tight">{{ t('pricing.title') }}</h2>
      <p class="mt-4 text-lg text-muted">{{ t('pricing.subtitle') }}</p>
    </div>

    <div v-reveal class="card mx-auto mt-12 max-w-3xl overflow-hidden p-0">
      <table class="w-full border-collapse text-left">
        <thead>
          <tr class="border-b border-line font-display">
            <th scope="col" class="px-4 py-4 text-sm font-semibold text-muted max-[379px]:px-3 sm:px-6">{{ t('pricing.feature') }}</th>
            <th scope="col" class="w-[24%] px-2 py-4 text-center text-base font-bold max-[379px]:px-1 sm:w-[22%]">{{ t('pricing.free') }}</th>
            <th scope="col" class="w-[24%] bg-tint px-2 py-4 text-center text-base font-bold max-[379px]:px-1 sm:w-[22%]">{{ t('pricing.pro') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, rowIndex) in comparisonRows" :key="row.id" class="border-b border-line last:border-b-0">
            <th scope="row" class="px-4 py-3.5 text-[15px] font-normal max-[379px]:px-3 max-[379px]:text-sm sm:px-6">{{ t(`pricing.rows.${row.id}.label`) }}</th>
            <td v-for="column in (['free', 'pro'] as const)" :key="column" class="px-2 py-3.5 text-center text-sm max-[379px]:px-1" :class="{ 'bg-tint/60': column === 'pro' }">
              <span v-if="row[column] === 'text'" class="font-display text-xs font-semibold sm:text-sm">{{ cellLabel(row.id, column, row[column]) }}</span>
              <template v-else>
                <svg v-if="row[column] === 'included'" aria-hidden="true" viewBox="0 0 24 24" class="mx-auto h-5 w-5 text-highlight" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path class="drawn-check" pathLength="1" :style="{ '--check-index': rowIndex }" d="m5 12 4.5 4.5L19 7" /></svg>
                <span v-else aria-hidden="true" class="mx-auto block h-0.5 w-3 rounded bg-line" />
                <span class="sr-only">{{ cellLabel(row.id, column, row[column]) }}</span>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 v-reveal class="mt-20 text-center text-2xl font-bold sm:text-3xl">{{ t('pricing.plansTitle') }}</h3>
    <ul class="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
      <li
        v-for="(plan, index) in plans"
        :key="plan.id"
        v-reveal="index * 80"
        class="plan card relative flex flex-col p-6"
        :class="{ 'plan-highlighted md:-order-1': plan.isHighlighted }"
      >
        <div class="flex flex-wrap items-center gap-2">
          <h4 class="text-lg font-bold">{{ plan.name }}</h4>
          <template v-if="plan.isHighlighted">
            <span class="pill bg-soft text-[#0f3040]">{{ t('pricing.trial') }}</span>
            <span class="pill">{{ t('pricing.saving', { percent: pricing.yearlySavingPercent }) }}</span>
          </template>
        </div>
        <p v-if="plan.isHighlighted" class="mt-1 text-sm font-semibold text-highlight">{{ t('pricing.recommended') }}</p>
        <p class="mt-5 flex items-baseline gap-1.5">
          <span class="font-display text-4xl font-bold">{{ plan.price }}</span>
          <span class="text-muted">{{ plan.period }}</span>
        </p>
        <p class="mt-1 mb-6 min-h-6 text-sm text-muted">{{ plan.detail }}</p>
        <a :href="playStoreLink('plans')" class="mt-auto w-full text-center sm:whitespace-nowrap" :class="plan.isHighlighted ? 'button-primary' : 'plan-secondary'">
          {{ t('pricing.planCta') }}
        </a>
      </li>
    </ul>
    <p class="mx-auto mt-6 max-w-2xl text-center text-sm text-muted">{{ t('pricing.note') }}</p>
    <p v-if="showsAppLanguages" class="mx-auto mt-2 max-w-2xl text-center text-sm text-muted">{{ t('cta.appLanguages') }}</p>
  </section>
</template>

<style scoped>
.plan-highlighted {
  border: 2px solid var(--c-soft);
  box-shadow: var(--shadow-raised);
}

.plan-secondary {
  display: inline-flex;
  justify-content: center;
  border-radius: var(--radius-button);
  border: 1.5px solid var(--c-line);
  padding: 0.6rem 1.25rem;
  font-family: var(--font-display);
  font-weight: 600;
  transition: background-color 160ms var(--ease-out-soft);
}

@media (hover: hover) and (pointer: fine) {
  .plan-secondary:hover {
    background: var(--c-tint);
  }
}
</style>
