import { test } from 'node:test'
import assert from 'node:assert/strict'
import { summarize } from './aggregate.mjs'

// Band "1400-1599" unless said otherwise; leavePly 0 = never left the book in its replayed plies.
const game = (over = {}) => ({ speed: 'blitz', whiteElo: 1500, blackElo: 1500, result: 1, opening: 0, leavePly: 9, ...over })
const families = ['Caro-Kann Defense', 'Sicilian Defense']
const games = [
  game({ leavePly: 3 }), // move 2, white leaves, white wins
  game({ leavePly: 9, result: 0 }), // move 5, white leaves and loses
  game({ leavePly: 10, result: 0.5 }), // move 5, black leaves, draw
  game({ leavePly: 0, opening: 1 }), // still in the book
  game({ leavePly: 4, whiteElo: 1700, blackElo: 1400, opening: -1 }), // not the same level (band 1400-1599)
  game({ speed: 'rapid', whiteElo: 2300, blackElo: 2300 }),
]
const summary = summarize(games, { families, thin: 3, top: 5 })
const cell = (table, band) => table.find(row => row.band === band)

test('gives the move where games leave the book by speed and band', () => {
  assert.deepEqual(cell(summary.leaving.blitz, '1400-1599'), { band: '1400-1599', n: 5, q1: 2, median: 5, q3: 5, stillInBook: 20 })
  assert.equal(cell(summary.leaving.all, '1400-1599').n, 5)
})

test('marks the cells under the threshold as too few games', () => {
  assert.deepEqual(cell(summary.leaving.rapid, '2200 and above'), { band: '2200 and above', n: 1, tooFew: true })
  assert.deepEqual(cell(summary.leaving.classical, 'under 1000'), { band: 'under 1000', n: 0, tooFew: true })
})

test('scores the player who leaves first, at the same level only', () => {
  const row = cell(summary.leaverScore.blitz, '1400-1599')
  assert.equal(row.n, 3)
  assert.equal(row.score, 50)
  assert.ok(row.low < 50 && row.high > 50)
})

test('ranks the openings of each band by games, with share and White\'s score', () => {
  const band = cell(summary.openings, '1400-1599')
  assert.equal(band.n, 5)
  assert.deepEqual(band.top, [{ name: 'Caro-Kann Defense', n: 3, share: 60, whiteScore: 50 }])
})
