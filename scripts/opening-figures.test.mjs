import { test } from 'node:test'
import assert from 'node:assert/strict'
import { openingFiguresFaults } from './opening-figures.mjs'

const study = {
  leaving: { all: [{ band: 'under 1000', n: 9000, median: 3 }] },
  repertoires: {
    caro_kann: { bands: [{ band: 'under 1000', n: 100, tooFew: true }, { band: '1000-1199', n: 3000, share: 4.7, score: 50.6 }] },
    slav: { bands: [{ band: 'under 1000', n: 3000, share: 1.2, score: 48 }] },
  },
}
const sentences = [
  'Below 1200, :study-value{of="repertoires.caro_kann.bands.1.share" format="percent"} of games reach the Caro-Kann, and Black scores :study-value{of="repertoires.caro_kann.bands.1.score" format="percent"} in them, close to an even result for a defence that many coaches call solid.',
  'Players leave theory around move :study-value{of="leaving.all.0.median"} at that level, so the first moves of the repertoire already cover most of what an opponent plays against it.',
].join(' ')
const page = (figures, { before = false } = {}) => {
  const chapters = '::opening-chapter{id="basics"}\nText.\n::\n\n::opening-chapter{id="advance"}\nText.\n::\n'
  const block = figures === null ? '' : `\n::opening-figures\n${figures}\n::\n`
  return `---\ntitle: "Caro-Kann"\nkey: "caro_kann"\n---\n\nIntro.\n\n${before ? block + chapters : chapters + block}`
}
const faults = (markdown, key = 'caro_kann') => openingFiguresFaults({ file: 'en/caro-kann-defense.md', markdown, key, study })

test('accepts a block of two sentences after the chapters, its numbers in the aggregates', () => {
  assert.deepEqual(faults(page(sentences)), [])
})

test('asks for exactly one block, after the last chapter', () => {
  assert.match(faults(page(null)).join(), /en\/caro-kann-defense\.md: no ::opening-figures block/)
  assert.match(faults(page(sentences, { before: true })).join(), /before the last chapter/)
  assert.match(faults(page(`${sentences}\n::\n\n::opening-figures\n${sentences}`)).join(), /2 ::opening-figures blocks/)
})

test('asks for 2 to 3 sentences and 40 to 100 words', () => {
  assert.match(faults(page('One sentence with enough words to pass the word count of the figures section, which asks for forty words at the least, so here are some more words, and then a few more words to make sure that the count is passed easily by it.')).join(), /1 sentences, 2 to 3 expected/)
  const four = `${sentences} One more sentence here. And another one here.`
  assert.match(faults(page(four)).join(), /4 sentences, 2 to 3 expected/)
  assert.match(faults(page('Short one. Short two.')).join(), /4 words, 40 to 100 expected/)
  const long = `${sentences} ${'word '.repeat(60)}end.`
  assert.match(faults(page(long)).join(), /\d+ words, 40 to 100 expected/)
})

test('refuses a number of another repertoire, a missing one and a thin band', () => {
  const other = sentences.replace('repertoires.caro_kann.bands.1.score', 'repertoires.slav.bands.0.score')
  assert.match(faults(page(other)).join(), /"repertoires\.slav\.bands\.0\.score" belongs to another repertoire/)
  const missing = sentences.replace('leaving.all.0.median', 'leaving.all.7.median')
  assert.match(faults(page(missing)).join(), /no reported number at "leaving\.all\.7\.median"/)
  const thin = sentences.replace('repertoires.caro_kann.bands.1.share', 'repertoires.caro_kann.bands.0.share')
  assert.match(faults(page(thin)).join(), /no reported number at "repertoires\.caro_kann\.bands\.0\.share"/)
})
