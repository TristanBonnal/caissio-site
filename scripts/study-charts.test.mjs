import { test } from 'node:test'
import assert from 'node:assert/strict'
import { leavingChart, leaverScoreChart, openingsChart, repertoireChart, chartColors } from '../app/utils/studyCharts.ts'

const bands = ['under 1000', '1000-1199', '1200-1399', '1400-1599', '1600-1799', '1800-1999', '2000-2199', '2200 and above']
const row = (band, i) => ({ band, n: 5000, q1: 3 + i, median: 4 + i, q3: 6 + i, stillInBook: 1 })
const thin = band => ({ band, n: 100, tooFew: true })
const aggregates = {
  leaving: {
    blitz: bands.map(row),
    rapid: bands.map((band, i) => (i === 7 ? thin(band) : row(band, i + 1))),
    classical: bands.map((band, i) => (i < 6 ? thin(band) : row(band, i))),
  },
  leaverScore: { all: bands.map((band, i) => (i === 0 ? thin(band) : { band, n: 9000, score: 47 + i / 2, low: 46 + i / 2, high: 48 + i / 2 })) },
  openings: bands.map((band, i) => ({
    band,
    n: 10000,
    top: [
      { name: 'Sicilian Defense', n: 2000 + i * 100, share: 20 + i, whiteScore: 50 },
      { name: 'Queen\'s Pawn Game', n: 2000, share: 15 - i, whiteScore: 52 },
      { name: 'French Defense', n: 2000, share: 10, whiteScore: 49 },
    ],
  })),
}
const labels = {
  locale: 'en',
  title: 'Move where games leave the book',
  description: 'The median move rises with rating.',
  speeds: { blitz: 'Blitz', rapid: 'Rapid', classical: 'Classical' },
  bands: ['<1000', '1000', '1200', '1400', '1600', '1800', '2000', '2200+'],
  ratingAxis: 'Average rating',
  moveAxis: 'Move',
  scoreAxis: 'Score of the player who leaves first',
  shareAxis: 'Share of games',
  opening: name => name,
}

test('the same aggregates give the same SVG', () => {
  for (const chart of [leavingChart, leaverScoreChart, openingsChart]) {
    assert.equal(chart(aggregates, labels), chart(structuredClone(aggregates), labels))
  }
})

test('a chart is an image named by its title and finding', () => {
  const svg = leavingChart(aggregates, labels)
  assert.match(svg, /^<svg [^>]*role="img"/)
  assert.match(svg, /<title[^>]*>Move where games leave the book<\/title>/)
  assert.match(svg, /<desc[^>]*>The median move rises with rating.<\/desc>/)
  assert.match(svg, /viewBox="0 0 \d+ \d+"/)
})

test('the leaving chart draws one line per speed, broken where a cell has too few games, with a legend', () => {
  const svg = leavingChart(aggregates, labels)
  assert.equal(svg.match(/<path class="line /g).length, 3)
  for (const speed of ['Blitz', 'Rapid', 'Classical']) assert.match(svg, new RegExp(`>${speed}<`))
  const classical = svg.match(/<path class="line classical" d="([^"]+)"/)[1]
  assert.equal(classical.match(/M/g).length, 1)
  assert.equal(classical.match(/L/g).length, 1)
})

test('the score chart draws a dot and an interval per band with enough games, and the 50 % line', () => {
  const svg = leaverScoreChart(aggregates, labels)
  assert.equal(svg.match(/<circle /g).length, 7)
  assert.equal(svg.match(/class="interval"/g).length, 7)
  assert.match(svg, /class="reference"/)
})

test('the openings chart compares the lowest and highest bands with enough games', () => {
  const svg = openingsChart(aggregates, labels)
  assert.match(svg, />Sicilian Defense</)
  assert.match(svg, />&lt;1000</)
  assert.match(svg, />2200\+</)
  assert.equal(svg.match(/class="dumbbell"/g).length, 3)
})

test('the openings chart draws only families known in both bands, never a share it does not have', () => {
  const partial = structuredClone(aggregates)
  partial.openings[7].top = partial.openings[7].top.filter(family => family.name !== 'French Defense')
  const svg = openingsChart(partial, labels)
  assert.doesNotMatch(svg, />French Defense</)
  assert.equal(svg.match(/class="dumbbell"/g).length, 2)
})

test('the leaving chart keeps equal medians of two speeds apart', () => {
  const same = structuredClone(aggregates)
  same.leaving.rapid = same.leaving.blitz
  const svg = leavingChart(same, labels)
  const first = speed => svg.match(new RegExp(`<path class="line ${speed}" d="M([\\d.]+) `))[1]
  assert.notEqual(first('blitz'), first('rapid'))
})

test('escapes text', () => {
  const svg = openingsChart(aggregates, { ...labels, opening: name => `${name} <&>` })
  assert.match(svg, /Sicilian Defense &lt;&amp;&gt;/)
})

test('page charts follow the theme, files carry fixed colours', () => {
  assert.match(leavingChart(aggregates, labels), /light-dark\(/)
  const light = leavingChart(aggregates, labels, { theme: 'light' })
  assert.doesNotMatch(light, /light-dark|var\(/)
  assert.match(light, new RegExp(chartColors.light.series[0]))
})

const repertoire = {
  side: 'black',
  fen: 'rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
  ply: 2,
  bands: bands.map((band, i) => (i === 0 ? thin(band) : { band, n: 3000, share: 2 + i * 0.5, score: 49, low: 47, high: 51, q1: 3, median: 4, q3: 5, stillInBook: 0 })),
}

test('the repertoire chart draws one bar per band with enough games, labelled with its share', () => {
  const svg = repertoireChart({ ...aggregates, repertoires: { caro_kann: repertoire } }, 'caro_kann', { ...labels, title: 'Share of games <reaching> 1.e4 c6' })
  assert.match(svg, /^<svg [^>]*role="img"[^>]*viewBox="0 0 400 \d+"/)
  assert.match(svg, /<title[^>]*>Share of games &lt;reaching&gt; 1.e4 c6<\/title>/)
  assert.equal(svg.match(/<rect class="bar"/g).length, 7)
  assert.match(svg, />5,5 %<|>5.5%</)
  assert.match(svg, />—</)
  assert.equal(svg, repertoireChart(structuredClone({ ...aggregates, repertoires: { caro_kann: repertoire } }), 'caro_kann', { ...labels, title: 'Share of games <reaching> 1.e4 c6' }))
})

test('the repertoire chart refuses a repertoire the aggregates do not hold', () => {
  assert.throws(() => repertoireChart(aggregates, 'caro_kann', labels), /caro_kann/)
})
