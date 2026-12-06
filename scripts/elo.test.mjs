import { test } from 'node:test'
import assert from 'node:assert/strict'
import { expectedScore, kFactor, effectiveK, ratingResult, performanceRating, scoreToDifference, parseEloQuery, eloQuery } from '../app/utils/elo.ts'

test('table 8.1.2: the expected score of the higher and the lower rated player', () => {
  assert.equal(expectedScore(1800, 1800), 0.5)
  assert.equal(expectedScore(1803, 1800), 0.5)
  assert.equal(expectedScore(1804, 1800), 0.51)
  assert.equal(expectedScore(1800, 1804), 0.49)
  assert.equal(expectedScore(1900, 1800), 0.64)
  assert.equal(expectedScore(1800, 1900), 0.36)
  assert.equal(expectedScore(2000, 1800), 0.76)
  assert.equal(expectedScore(1800, 2000), 0.24)
})

test('a difference over 400 points counts as 400 for a player rated under 2650', () => {
  assert.equal(expectedScore(1500, 2100), 0.08)
  assert.equal(expectedScore(2100, 1500), 0.92)
  assert.equal(expectedScore(2649, 1900), 0.92)
})

test('a player rated 2650 or more uses the real difference', () => {
  assert.equal(expectedScore(2650, 2000), 0.99)
  assert.equal(expectedScore(2750, 2000), 1)
})

test('K factors by the regulations\' conditions', () => {
  assert.equal(kFactor({ rating: 1500, fewerThan30Games: true, under18: false, reached2400: false }), 40)
  assert.equal(kFactor({ rating: 2200, fewerThan30Games: false, under18: true, reached2400: false }), 40)
  assert.equal(kFactor({ rating: 2300, fewerThan30Games: false, under18: true, reached2400: false }), 20)
  assert.equal(kFactor({ rating: 1800, fewerThan30Games: false, under18: false, reached2400: false }), 20)
  assert.equal(kFactor({ rating: 2390, fewerThan30Games: false, under18: false, reached2400: true }), 10)
})

test('K times the number of games stays within 700', () => {
  assert.equal(effectiveK(40, 17), 40)
  assert.equal(effectiveK(40, 18), 38)
  assert.equal(effectiveK(20, 35), 20)
  assert.equal(effectiveK(20, 36), 19)
})

test('a win between equals at K = 20: expected 0.50, +10, 1810', () => {
  const result = ratingResult({ rating: 1800, k: 20, games: [{ opponent: 1800, score: 1 }] })
  assert.equal(result.games[0].expected, 0.5)
  assert.equal(result.games[0].change, 10)
  assert.equal(result.change, 10)
  assert.equal(result.newRating, 1810)
})

test('the change is the sum of score minus expectation, times K, rounded at the end, half away from zero', () => {
  // 1 - 0.64 = 0.36 and 0 - 0.24 = -0.24: 0.12 × 20 = 2.4 → 2.
  const mixed = ratingResult({ rating: 1900, k: 20, games: [{ opponent: 1800, score: 1 }, { opponent: 2100, score: 0 }] })
  assert.equal(mixed.change, 2)
  // Three draws against a player 100 points lower: 3 × (0.5 - 0.64) = -0.42, × 10 = -4.2 → -4.
  assert.equal(ratingResult({ rating: 1900, k: 10, games: Array(3).fill({ opponent: 1800, score: 0.5 }) }).change, -4)
  // A half-point total: a draw 70 points up or down is ±0.10, × 25 = ±2.5 → ±3 (no float drift).
  assert.equal(ratingResult({ rating: 1800, k: 25, games: [{ opponent: 1870, score: 0.5 }] }).change, 3)
  assert.equal(ratingResult({ rating: 1870, k: 25, games: [{ opponent: 1800, score: 0.5 }] }).change, -3)
})

test('the K factor is lowered when the games would push K times n over 700', () => {
  const result = ratingResult({ rating: 1500, k: 40, games: Array(20).fill({ opponent: 1500, score: 1 }) })
  assert.equal(result.k, 35)
  assert.equal(result.change, 350)
})

test('table 8.1.1: from a percentage score to a rating difference', () => {
  assert.equal(scoreToDifference(0.5), 0)
  assert.equal(scoreToDifference(0.75), 193)
  assert.equal(scoreToDifference(0.25), -193)
  assert.equal(scoreToDifference(1), 800)
  assert.equal(scoreToDifference(0), -800)
  assert.equal(scoreToDifference(2 / 3), 125)
})

test('the performance is the opponents\' average plus the table\'s difference', () => {
  assert.equal(performanceRating(Array(3).fill({ opponent: 1800, score: 0.5 })), 1800)
  assert.equal(performanceRating([{ opponent: 1700, score: 1 }, { opponent: 1900, score: 1 }, { opponent: 1800, score: 0 }, { opponent: 1800, score: 1 }]), 1993)
  assert.equal(performanceRating([]), null)
})

test('the rating, K and games go to the URL query and come back from it', () => {
  const input = { rating: 1800, k: 20, games: [{ opponent: 1850, score: 1 }, { opponent: 1700, score: 0.5 }] }
  const query = eloQuery(input)
  assert.deepEqual(query, { rating: '1800', k: '20', games: '1850w.1700d' })
  assert.deepEqual(parseEloQuery(query), input)
})

test('a query with an unknown K or a malformed game gives no input', () => {
  assert.equal(parseEloQuery({ rating: '1800', k: '25', games: '' }), null)
  assert.equal(parseEloQuery({ rating: '1800', k: '20', games: '1850x' }), null)
  assert.equal(parseEloQuery({ rating: 'x', k: '20', games: '' }), null)
})
