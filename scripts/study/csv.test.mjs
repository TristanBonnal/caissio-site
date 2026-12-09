import { test } from 'node:test'
import assert from 'node:assert/strict'
import { studyCsvFiles } from './csv.mjs'

const aggregates = {
  month: '2026-11',
  leaving: {
    blitz: [{ band: 'under 1000', n: 100, tooFew: true }, { band: '1000-1199', n: 5000, q1: 3, median: 4, q3: 6, stillInBook: 1.5 }],
    rapid: [], classical: [], all: [],
  },
  leaverScore: { all: [{ band: '1000-1199', n: 9000, score: 48.2, low: 47.1, high: 49.3 }], blitz: [], rapid: [], classical: [] },
  openings: [{ band: 'under 1000', n: 1000, top: [] }, { band: '1000-1199', n: 20000, top: [{ name: 'Sicilian Defense, "Open"', n: 4000, share: 20, whiteScore: 51.5 }] }],
  repertoires: {
    caro_kann: {
      side: 'black',
      fen: 'rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
      ply: 2,
      bands: [{ band: 'under 1000', n: 120, tooFew: true }, { band: '1000-1199', n: 2400, share: 12, score: 49.5, low: 47.5, high: 51.5, q1: 3, median: 5, q3: 6, stillInBook: 0.4 }],
    },
  },
  sensitivity: { 25: { bookPositions: 900, leavingMedian: [{ band: '1000-1199', median: 5 }], leaverScore: [{ band: '1000-1199', score: null }] } },
}
const files = studyCsvFiles(aggregates, { definitionsUrl: 'https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/#methods' })
const lines = name => files[name].trimEnd().split('\n')

test('writes one file per table', () => {
  assert.deepEqual(Object.keys(files).sort(), ['leaver-score.csv', 'leaving-the-book.csv', 'openings.csv', 'repertoires.csv', 'sensitivity.csv'])
})

test('starts each file with the license, the credit, the month and the definitions', () => {
  for (const name of Object.keys(files)) {
    const [license, source, month, definitions] = lines(name)
    assert.equal(license, '# License: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), credit "Caïssio, caissio.app"')
    assert.equal(source, '# Source: lichess.org open database (CC0), https://database.lichess.org/')
    assert.equal(month, '# Month: 2026-11')
    assert.equal(definitions, '# Definitions: https://caissio.app/en/blog/when-do-chess-players-leave-opening-theory/#methods')
  }
})

test('writes columns and rows, with too few games stated', () => {
  const rows = lines('leaving-the-book.csv').filter(line => !line.startsWith('#'))
  assert.equal(rows[0], 'speed,rating_band,games,q1_move,median_move,q3_move,still_in_book_pct,note')
  assert.equal(rows[1], 'blitz,under 1000,100,,,,,too few games')
  assert.equal(rows[2], 'blitz,1000-1199,5000,3,4,6,1.5,')
})

test('quotes fields that need it', () => {
  const rows = lines('openings.csv').filter(line => !line.startsWith('#'))
  assert.equal(rows[0], 'rating_band,band_games,opening_family,games,share_pct,white_score_pct')
  assert.equal(rows[1], '1000-1199,20000,"Sicilian Defense, ""Open""",4000,20,51.5')
})

test('keeps the score intervals and the sensitivity', () => {
  assert.equal(lines('leaver-score.csv').at(-1), 'all,1000-1199,9000,48.2,47.1,49.3,')
  const sensitivity = lines('sensitivity.csv').filter(line => !line.startsWith('#'))
  assert.equal(sensitivity[0], 'book_threshold,book_positions,rating_band,median_move,leaver_score_pct')
  assert.equal(sensitivity[1], '25,900,1000-1199,5,')
})

test('writes one row per repertoire and band, with the games of the band and too few games stated', () => {
  const rows = lines('repertoires.csv').filter(line => !line.startsWith('#'))
  assert.equal(rows[0], 'repertoire,side,position_fen,rating_band,band_games,games,share_pct,side_score_pct,ci95_low_pct,ci95_high_pct,q1_move,median_move,q3_move,still_in_book_pct,note')
  assert.equal(rows[1], 'caro_kann,black,rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2,under 1000,1000,120,,,,,,,,,too few games')
  assert.equal(rows[2], 'caro_kann,black,rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2,1000-1199,20000,2400,12,49.5,47.5,51.5,3,5,6,0.4,')
})

test('writes no repertoires file for an edition without repertoire figures', () => {
  const older = { ...aggregates }
  delete older.repertoires
  assert.ok(!('repertoires.csv' in studyCsvFiles(older, { definitionsUrl: 'x' })))
})
