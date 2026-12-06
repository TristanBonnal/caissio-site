import { test } from 'node:test'
import assert from 'node:assert/strict'
import { speedOf, keepGame, ratingBand, BANDS, sameLevel, wilson, quantiles, isSampled, gameId } from './stats.mjs'

const game = (headers, plies = 20) => ({
  headers: { Event: 'Rated Blitz game', Site: 'https://lichess.org/game/abcdefgh', Result: '1-0', WhiteElo: '1500', BlackElo: '1450', Termination: 'Normal', ...headers },
  plies: Array(Math.min(plies, 40)).fill('e4'),
  more: plies > 40,
})

test('reads the speed from lichess\'s Event header', () => {
  assert.equal(speedOf('Rated Blitz game'), 'blitz')
  assert.equal(speedOf('Rated Rapid tournament https://lichess.org/tournament/x'), 'rapid')
  assert.equal(speedOf('Classical swiss https://lichess.org/swiss/x'), 'classical')
  assert.equal(speedOf('Rated Bullet game'), null)
  assert.equal(speedOf('Rated UltraBullet game'), null)
  assert.equal(speedOf('Rated Correspondence game'), null)
})

test('keeps rated blitz, rapid and classical games with both ratings, a normal result and 10 moves', () => {
  assert.deepEqual(keepGame(game({})), { speed: 'blitz', whiteElo: 1500, blackElo: 1450, result: 1 })
  assert.equal(keepGame(game({ Result: '1/2-1/2' })).result, 0.5)
  assert.equal(keepGame(game({ Result: '0-1' })).result, 0)
  assert.equal(keepGame(game({ Event: 'Rated Bullet game' })), null)
  assert.equal(keepGame(game({ BlackElo: '?' })), null)
  assert.equal(keepGame(game({ Result: '*' })), null)
  assert.equal(keepGame(game({ Termination: 'Abandoned' })), null)
  assert.equal(keepGame(game({ Termination: 'Rules infraction' })), null)
  assert.equal(keepGame(game({}, 19)), null)
  assert.ok(keepGame(game({}, 60)))
})

test('bands the average rating by 200 points', () => {
  assert.equal(BANDS.length, 8)
  assert.equal(BANDS[0], 'under 1000')
  assert.equal(BANDS[7], '2200 and above')
  assert.equal(BANDS[ratingBand(990, 1010)], '1000-1199')
  assert.equal(BANDS[ratingBand(800, 1100)], 'under 1000')
  assert.equal(BANDS[ratingBand(2199, 2199)], '2000-2199')
  assert.equal(BANDS[ratingBand(2100, 2300)], '2200 and above')
  assert.equal(BANDS[ratingBand(2900, 3000)], '2200 and above')
})

test('same level means ratings at most 100 points apart', () => {
  assert.equal(sameLevel(1500, 1600), true)
  assert.equal(sameLevel(1601, 1500), false)
})

test('gives the 95 % Wilson interval of a score', () => {
  const [low, high] = wilson(50, 100)
  assert.ok(Math.abs(low - 0.4038) < 1e-4)
  assert.ok(Math.abs(high - 0.5962) < 1e-4)
  const [low0, high0] = wilson(0, 10)
  assert.equal(low0, 0)
  assert.ok(high0 > 0.27 && high0 < 0.28)
})

test('gives quartiles and median from a histogram', () => {
  const histogram = [0, 0, 0, 1, 0, 2, 0, 0, 0, 1]
  assert.deepEqual(quantiles(histogram), { q1: 3, median: 5, q3: 5 })
  assert.deepEqual(quantiles([0, 4]), { q1: 1, median: 1, q3: 1 })
  assert.equal(quantiles([0, 0]), null)
})

test('samples the same games on every run, about one in k', () => {
  assert.equal(gameId('https://lichess.org/game/IfpLcmIp'), 'IfpLcmIp')
  const ids = Array.from({ length: 20000 }, (_, i) => `g${i.toString(36).padStart(7, '0')}`)
  const sampled = ids.filter(id => isSampled(id, 10))
  assert.deepEqual(sampled, ids.filter(id => isSampled(id, 10)))
  assert.ok(sampled.length > 1800 && sampled.length < 2200, `${sampled.length}`)
  assert.equal(ids.filter(id => isSampled(id, 1)).length, 20000)
})
