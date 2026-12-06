// The training plan (add-free-tools D4), built from the sample week of the guide on improving
// at chess. Pure, so that node --test checks it (scripts/training-plan.test.mjs).

export type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'
export type Activity = 'tactics' | 'openingReview' | 'openingNew' | 'endgame' | 'game'

export interface PlanSlot {
  activity: Activity
  minutes: number
  /** For a game slot: how many games, each followed by its analysis. */
  games?: number
}

export interface PlanDay {
  day: Day
  slots: PlanSlot[]
}

export interface Plan {
  days: PlanDay[]
}

export interface PlanChoice {
  hours: number
  days: number
}

export const hourChoices = Array.from({ length: 19 }, (_, index) => 1 + index / 2)
export const dayChoices = [3, 4, 5, 6, 7]

const week: Day[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
const activityOrder: Activity[] = ['tactics', 'openingReview', 'openingNew', 'endgame', 'game']

// The guide's sample week: about 4 hours, 245 minutes.
const guideHours = 4
const guideWeek: Record<Day, PlanSlot[]> = {
  mon: [{ activity: 'tactics', minutes: 15 }, { activity: 'openingReview', minutes: 10 }],
  tue: [{ activity: 'tactics', minutes: 15 }, { activity: 'openingReview', minutes: 10 }],
  wed: [{ activity: 'endgame', minutes: 20 }],
  thu: [{ activity: 'tactics', minutes: 15 }, { activity: 'openingReview', minutes: 10 }],
  fri: [{ activity: 'tactics', minutes: 15 }, { activity: 'openingNew', minutes: 15 }],
  sat: [{ activity: 'game', minutes: 60, games: 1 }],
  sun: [{ activity: 'game', minutes: 60, games: 1 }],
}

// Shortest useful slots: a tactics session, an endgame position, a game with its analysis.
const minimumMinutes: Record<Activity, number> = { tactics: 10, openingReview: 5, openingNew: 5, endgame: 10, game: 30 }
const gameBlock = 60

// The weekdays kept for 1 to 5 weekdays, spread over the week; the weekend is always kept.
const keptWeekdays: Record<number, Day[]> = {
  1: ['wed'],
  2: ['tue', 'thu'],
  3: ['mon', 'wed', 'fri'],
  4: ['mon', 'tue', 'thu', 'fri'],
  5: ['mon', 'tue', 'wed', 'thu', 'fri'],
}

type Week = Map<Day, PlanSlot[]>

const roundToFive = (minutes: number) => Math.round(minutes / 5) * 5
const dayMinutes = (slots: PlanSlot[]) => slots.reduce((sum, slot) => sum + slot.minutes, 0)
const weekMinutes = (plan: Week) => [...plan.values()].reduce((sum, slots) => sum + dayMinutes(slots), 0)

function addSlot(slots: PlanSlot[], slot: PlanSlot) {
  const same = slots.find(candidate => candidate.activity === slot.activity)
  if (!same) {
    slots.push({ ...slot })
    return
  }
  same.minutes += slot.minutes
  if (slot.games) same.games = (same.games ?? 0) + slot.games
}

function scaledWeek(ratio: number): Week {
  return new Map(week.map(day => [day, guideWeek[day].map(slot => ({
    ...slot,
    minutes: Math.max(minimumMinutes[slot.activity], roundToFive(slot.minutes * ratio)),
  }))]))
}

// Dropped weekdays hand their work, in week order, to the kept weekday with the fewest minutes.
function keepDays(plan: Week, days: number): Week {
  const kept = keptWeekdays[days - 2]!
  const result: Week = new Map(week.filter(day => kept.includes(day) || day === 'sat' || day === 'sun')
    .map(day => [day, plan.get(day)!.map(slot => ({ ...slot }))]))
  for (const day of week.filter(candidate => !result.has(candidate))) {
    const target = kept.reduce((lightest, candidate) =>
      dayMinutes(result.get(candidate)!) < dayMinutes(result.get(lightest)!) ? candidate : lightest)
    for (const slot of plan.get(day)!) addSlot(result.get(target)!, slot)
  }
  return result
}

// Under the guide's time, slots give way in this order until the week fits: the new line, opening
// reviews, the second game, tactics sessions (latest first), then the last review. One tactics
// session, one game and the endgame stay, shortened at most to their minimum. A slot that can
// absorb what is left is shortened; otherwise it goes.
function trim(plan: Week, budget: number) {
  const latestFirst = [...week].reverse()
  const slotsOf = (activity: Activity, keep = false) => latestFirst.flatMap(day =>
    (plan.get(day) ?? []).filter(slot => slot.activity === activity).map(slot => ({ day, slot, keep })))
  const tactics = slotsOf('tactics')
  const games = slotsOf('game')
  const order = [
    ...slotsOf('openingNew'),
    ...slotsOf('openingReview').slice(0, -1),
    ...games.slice(0, -1),
    ...tactics.slice(0, -1),
    ...slotsOf('openingReview').slice(-1),
    ...tactics.slice(-1).map(entry => ({ ...entry, keep: true })),
    ...games.slice(-1).map(entry => ({ ...entry, keep: true })),
    ...slotsOf('endgame', true),
  ]
  for (const { day, slot, keep } of order) {
    const over = weekMinutes(plan) - budget
    if (over <= 0) return
    const spare = slot.minutes - minimumMinutes[slot.activity]
    if (over <= spare || keep) {
      slot.minutes -= Math.min(spare, Math.ceil(over / 5) * 5)
      continue
    }
    const slots = plan.get(day)!
    slots.splice(slots.indexOf(slot), 1)
  }
}

// Over the guide's time, the extra goes to games with their analysis, an hour each: Saturday,
// Sunday, then the lightest kept weekday, in turn; what is left lengthens Saturday's analysis.
function addGames(plan: Week, budget: number) {
  let extra = budget - weekMinutes(plan)
  const weekdays = week.filter(day => plan.has(day) && day !== 'sat' && day !== 'sun')
  let turn = 0
  while (extra >= gameBlock) {
    const lightest = weekdays.reduce((best, day) => dayMinutes(plan.get(day)!) < dayMinutes(plan.get(best)!) ? day : best)
    const day = (['sat', 'sun', lightest] as Day[])[turn % 3]!
    addSlot(plan.get(day)!, { activity: 'game', minutes: gameBlock, games: 1 })
    extra -= gameBlock
    turn++
  }
  const rest = Math.floor(extra / 5) * 5
  if (rest > 0) addSlot(plan.get('sat')!, { activity: 'game', minutes: rest, games: 0 })
}

export function trainingPlan({ hours, days }: PlanChoice): Plan {
  const budget = hours * 60
  const plan = keepDays(scaledWeek(Math.min(1, hours / guideHours)), days)
  if (hours < guideHours) trim(plan, budget)
  else addGames(plan, budget)
  return {
    days: week.flatMap((day) => {
      const slots = (plan.get(day) ?? []).filter(slot => slot.minutes > 0)
        .sort((a, b) => activityOrder.indexOf(a.activity) - activityOrder.indexOf(b.activity))
      return slots.length ? [{ day, slots }] : []
    }),
  }
}

export function planQuery({ hours, days }: PlanChoice): Record<string, string> {
  return { hours: String(hours), days: String(days) }
}

/** The hours and days read from a URL query, or null unless both are among the choices. */
export function parsePlanQuery(query: Record<string, unknown>): PlanChoice | null {
  const hours = Number(query.hours)
  const days = Number(query.days)
  if (typeof query.hours !== 'string' || typeof query.days !== 'string') return null
  return hourChoices.includes(hours) && dayChoices.includes(days) ? { hours, days } : null
}
