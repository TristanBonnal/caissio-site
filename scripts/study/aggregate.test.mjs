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

// Repertoire positions are hash pairs; a game reaches one when its hashes hold the pair.
const caro = [11, 22]
const slav = [33, 44]
const repertoires = [
  { key: 'caro_kann', side: 'black', fen: 'caro fen', ply: 2, hi: caro[0], lo: caro[1] },
  { key: 'slav', side: 'black', fen: 'slav fen', ply: 4, hi: slav[0], lo: slav[1] },
]
const withHashes = (over, ...positions) => ({ ...game(over), hashes: Uint32Array.from([1, 2, ...positions.flat(), 3, 4]) })
const repertoireGames = [
  withHashes({ result: 0, leavePly: 9 }, caro), // Black wins, leaves at move 5
  withHashes({ result: 0.5, leavePly: 11 }, caro), // draw, move 6
  withHashes({ result: 1, leavePly: 0 }, caro), // White wins, still in the book
  withHashes({ result: 1, leavePly: 7 }), // no repertoire
  withHashes({ result: 0, leavePly: 7, whiteElo: 2300, blackElo: 2300 }, slav), // 2200 and above
]
const repertoireSummary = summarize(repertoireGames, { families, thin: 3, repertoires })

test('counts the games that reach each repertoire, by band, with the side\'s score and exit move', () => {
  const band = repertoireSummary.repertoires.caro_kann.bands[3]
  assert.equal(band.band, '1400-1599')
  assert.equal(band.n, 3)
  assert.equal(band.share, 75)
  assert.equal(band.score, 50)
  assert.ok(band.low < 50 && band.high > 50)
  assert.deepEqual([band.q1, band.median, band.q3, band.stillInBook], [5, 6, 21, 33.3])
  assert.equal(repertoireSummary.repertoires.caro_kann.side, 'black')
  assert.equal(repertoireSummary.repertoires.caro_kann.fen, 'caro fen')
  assert.equal(repertoireSummary.repertoires.caro_kann.ply, 2)
  assert.equal(repertoireSummary.repertoires.caro_kann.bands.length, 8)
})

test('marks a repertoire band under the threshold as too few games', () => {
  assert.deepEqual(repertoireSummary.repertoires.slav.bands[7], { band: '2200 and above', n: 1, tooFew: true })
  assert.deepEqual(repertoireSummary.repertoires.slav.bands[3], { band: '1400-1599', n: 0, tooFew: true })
})

test('leaves the other aggregates as they are when repertoires are counted', () => {
  const plain = summarize(repertoireGames, { families, thin: 3 })
  const rest = { ...repertoireSummary }
  delete rest.repertoires
  assert.deepEqual(rest, plain)
  assert.equal(plain.repertoires, undefined)
})
