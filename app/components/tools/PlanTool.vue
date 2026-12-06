<script setup lang="ts">
// The training plan (add-free-tools D4): hours and days in, the week out, by the guide on
// improving at chess; state in the URL, and a printout of the week's table alone.
import { dayChoices, hourChoices, parsePlanQuery, planQuery, trainingPlan, type PlanChoice, type PlanSlot } from '~/utils/training-plan'

const { t, locale } = useI18n()
const { initial, write } = useQueryState()

const choice = reactive<PlanChoice>(parsePlanQuery(initial) ?? { hours: 4, days: 7 })
const plan = computed(() => trainingPlan(choice))
const total = computed(() => plan.value.days.flatMap(day => day.slots).reduce((sum, slot) => sum + slot.minutes, 0))

watch(choice, () => write(planQuery(choice)))

const hoursFormat = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 1 }))

function duration(minutes: number) {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (!hours) return t('tools.plan.minutes', { minutes: rest })
  return rest ? t('tools.plan.hoursMinutes', { hours, minutes: rest }) : t('tools.plan.hours', { hours })
}

function activity(slot: PlanSlot) {
  if (slot.activity !== 'game') return t(`tools.plan.activities.${slot.activity}`)
  return slot.games ? t('tools.plan.activities.game', slot.games) : t('tools.plan.activities.analysis')
}

/** A day's activities as one sentence: the first label capitalised, the next ones joined in lower case. */
function sentence(slots: PlanSlot[]) {
  return slots.map((slot, index) => {
    const label = activity(slot)
    const first = index === 0 ? label.charAt(0).toLocaleUpperCase(locale.value) : label.charAt(0).toLocaleLowerCase(locale.value)
    return first + label.slice(1)
  }).join(t('tools.plan.then'))
}

function times(slots: PlanSlot[]) {
  return slots.map(slot => duration(slot.minutes)).join(' + ')
}

function print() {
  window.print()
}
</script>

<template>
  <div>
    <form class="grid gap-8 sm:grid-cols-2" @submit.prevent>
      <div>
        <label for="plan-hours" class="field-label">{{ t('tools.plan.hoursLabel') }}</label>
        <select id="plan-hours" v-model.number="choice.hours" class="field-input mt-2">
          <option v-for="hours in hourChoices" :key="hours" :value="hours">{{ t('tools.plan.hoursOption', { hours: hoursFormat.format(hours) }, hours) }}</option>
        </select>
      </div>
      <fieldset>
        <legend class="field-label">{{ t('tools.plan.daysLabel') }}</legend>
        <div class="mt-2 flex flex-wrap gap-2.5">
          <label v-for="days in dayChoices" :key="days" class="field-choice">
            <input v-model.number="choice.days" type="radio" name="plan-days" :value="days">
            <span>{{ days }}</span>
          </label>
        </div>
      </fieldset>
    </form>

    <section class="plan-printout mt-10 border-t border-line pt-8" aria-labelledby="plan-title">
      <h2 id="plan-title" class="text-2xl font-bold">{{ t('tools.plan.title', { time: hoursFormat.format(choice.hours) }, choice.hours) }}</h2>
      <p class="mt-2 text-muted">{{ t('tools.plan.subtitle', { days: choice.days }) }}</p>
      <div class="mt-6 overflow-x-auto">
        <table class="plan-table w-full text-left">
          <caption class="sr-only">{{ t('tools.plan.caption') }}</caption>
          <thead>
            <tr>
              <th scope="col">{{ t('tools.plan.day') }}</th>
              <th scope="col">{{ t('tools.plan.what') }}</th>
              <th scope="col" class="hidden text-right sm:table-cell">{{ t('tools.plan.howLong') }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="day in plan.days" :key="day.day">
              <th scope="row">{{ t(`tools.plan.days.${day.day}`) }}</th>
              <td>
                {{ sentence(day.slots) }}
                <!-- A phone has no room for a third column: the times go under the activities. -->
                <span class="mt-1 block text-sm text-muted sm:hidden">{{ times(day.slots) }}</span>
              </td>
              <td class="hidden text-right whitespace-nowrap sm:table-cell">{{ times(day.slots) }}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">{{ t('tools.plan.total') }}</th>
              <td><span class="sm:hidden">{{ duration(total) }}</span></td>
              <td class="hidden text-right whitespace-nowrap sm:table-cell">{{ duration(total) }}</td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p class="plan-source mt-4 text-sm text-muted">{{ t('tools.plan.source') }}</p>
    </section>

    <div class="mt-6 flex flex-wrap items-center gap-4">
      <button type="button" class="button-quiet" @click="print">{{ t('tools.plan.print') }}</button>
      <p class="text-sm text-muted">{{ t('tools.plan.share') }}</p>
    </div>
  </div>
</template>

<style scoped>
.plan-table th,
.plan-table td {
  padding: 0.75rem 0.75rem 0.75rem 0;
  border-bottom: 1px solid var(--c-line);
  vertical-align: top;
}

.plan-table thead th {
  font-family: var(--font-display);
  font-size: 0.875rem;
  color: var(--color-muted);
}

.plan-table tfoot th,
.plan-table tfoot td {
  font-weight: 700;
  border-bottom: 0;
}

/* The printout shows the week's table alone: the rest of the page, the site's header, footer and
   download bar included, is hidden. */
@media print {
  :global(body *) {
    visibility: hidden;
  }

  /* Hidden elements keep their height: drop everything that neither holds nor sits in the printout,
     so the table prints on one page instead of the whole page's length. */
  :global(body *:not(.plan-printout, .plan-printout *, :has(.plan-printout))) {
    display: none !important;
  }

  .plan-printout,
  .plan-printout :deep(*) {
    visibility: visible;
  }

  .plan-printout {
    position: absolute;
    inset: 0 0 auto;
    margin: 0;
    padding: 0;
    border: 0;
    color: #000;
  }

  .plan-printout :deep(.text-muted) {
    color: #333;
  }
}
</style>
