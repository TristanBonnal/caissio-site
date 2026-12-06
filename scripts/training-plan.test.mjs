import { test } from 'node:test'
import assert from 'node:assert/strict'
import { trainingPlan, parsePlanQuery, planQuery, hourChoices, dayChoices } from '../app/utils/training-plan.ts'

// A plan written compactly: day → "activity minutes" pairs, games with their count.
function compact(plan) {
  return Object.fromEntries(plan.days.map(({ day, slots }) => [day, slots.map(slot =>
    slot.activity === 'game' ? `game${slot.games} ${slot.minutes}` : `${slot.activity} ${slot.minutes}`).join(', ')]))
}

const minutes = plan => plan.days.flatMap(day => day.slots).reduce((sum, slot) => sum + slot.minutes, 0)

test('4 hours on 7 days is the guide\'s sample week', () => {
  assert.deepEqual(compact(trainingPlan({ hours: 4, days: 7 })), {
    mon: 'tactics 15, openingReview 10',
    tue: 'tactics 15, openingReview 10',
    wed: 'endgame 20',
    thu: 'tactics 15, openingReview 10',
    fri: 'tactics 15, openingNew 15',
    sat: 'game1 60',
    sun: 'game1 60',
  })
})

test('2 hours on 7 days halves the week, dropping the new line, then a review', () => {
  const plan = trainingPlan({ hours: 2, days: 7 })
  assert.deepEqual(compact(plan), {
    mon: 'tactics 10, openingReview 5',
    tue: 'tactics 10, openingReview 5',
    wed: 'endgame 10',
    thu: 'tactics 10',
    fri: 'tactics 10',
    sat: 'game1 30',
    sun: 'game1 30',
  })
  assert.equal(minutes(plan), 120)
})

test('3 hours on 5 days keeps the weekend and moves the dropped weekdays\' work to the lightest days, then shortens the new line', () => {
  assert.deepEqual(compact(trainingPlan({ hours: 3, days: 5 })), {
    mon: 'tactics 20, openingReview 20',
    wed: 'tactics 10, openingReview 10, endgame 15',
    fri: 'tactics 10, openingNew 5',
    sat: 'game1 45',
    sun: 'game1 45',
  })
})

test('8 hours on 7 days adds long games, and the openings keep their 4-hour minutes', () => {
  const plan = trainingPlan({ hours: 8, days: 7 })
  assert.deepEqual(compact(plan), {
    mon: 'tactics 15, openingReview 10',
    tue: 'tactics 15, openingReview 10',
    wed: 'endgame 20, game1 60',
    thu: 'tactics 15, openingReview 10',
    fri: 'tactics 15, openingNew 15',
    sat: 'game2 175',
    sun: 'game2 120',
  })
  assert.equal(minutes(plan), 480)
})

test('1 hour keeps tactics, an opening review, the endgame and one game', () => {
  assert.deepEqual(compact(trainingPlan({ hours: 1, days: 7 })), {
    mon: 'tactics 10, openingReview 5',
    wed: 'endgame 10',
    sat: 'game1 30',
  })
})

test('every choice gives a week within its time, on at most its days, by the guide\'s rules', () => {
  assert.deepEqual(hourChoices.slice(0, 3), [1, 1.5, 2])
  assert.equal(hourChoices.at(-1), 10)
  assert.deepEqual(dayChoices, [3, 4, 5, 6, 7])
  for (const hours of hourChoices) {
    for (const days of dayChoices) {
      const plan = trainingPlan({ hours, days })
      const where = `${hours} h on ${days} days`
      const slots = plan.days.flatMap(day => day.slots)
      assert.ok(minutes(plan) <= (hours < 4 ? hours * 60 : Math.max(hours * 60, 245)), `${where}: ${minutes(plan)} minutes`)
      assert.ok(minutes(plan) >= hours * 60 - 30, `${where}: ${minutes(plan)} minutes`)
      assert.ok(plan.days.length <= days, where)
      assert.ok(plan.days.some(day => day.day === 'sat'), where)
      assert.ok(slots.every(slot => slot.minutes > 0 && slot.minutes % 5 === 0), where)
      assert.ok(slots.filter(slot => slot.activity === 'tactics').every(slot => slot.minutes >= 10), where)
      assert.equal(slots.filter(slot => slot.activity === 'endgame').length, 1, where)
      assert.ok(slots.some(slot => slot.activity === 'game'), where)
      if (hours >= 4) {
        const openings = slots.filter(slot => slot.activity.startsWith('opening')).reduce((sum, slot) => sum + slot.minutes, 0)
        assert.equal(openings, 45, where)
      }
    }
  }
})

test('the hours and days go to the URL query and come back from it', () => {
  assert.deepEqual(planQuery({ hours: 3.5, days: 5 }), { hours: '3.5', days: '5' })
  assert.deepEqual(parsePlanQuery({ hours: '3.5', days: '5' }), { hours: 3.5, days: 5 })
})

test('a query outside the choices gives no plan', () => {
  assert.equal(parsePlanQuery({ hours: '3.25', days: '5' }), null)
  assert.equal(parsePlanQuery({ hours: '11', days: '5' }), null)
  assert.equal(parsePlanQuery({ hours: '3', days: '2' }), null)
  assert.equal(parsePlanQuery({}), null)
})
