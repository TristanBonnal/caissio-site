import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { buildStarters, readAppSources } from './starters.mjs'
import { hubIntroFaults, openingFaults, writtenWords } from './opening-content.mjs'

const starters = buildStarters(await readAppSources(fileURLToPath(new URL('./fixtures/app/', import.meta.url))))
const words = count => Array.from({ length: count }, (_, index) => `mot${index}`).join(' ')

function page({ key = 'caro_kann', related = ['caro_kann_x', 'caro_kann'], chapters = ['advance', 'exchange'], body = 1000 } = {}) {
  const share = Math.floor(body / (chapters.length + 1))
  return [
    '---',
    'title: "Caro-Kann"',
    `key: "${key}"`,
    'related:',
    ...related.map(item => `  - "${item}"`),
    '---',
    '',
    words(body - share * chapters.length),
    '',
    ...chapters.flatMap(chapter => [`::opening-chapter{id="${chapter}"}`, words(share), '::', '']),
  ].join('\n')
}

const keys = new Set(['caro_kann', 'caro_kann_x'])
const check = (markdown, file = 'content/openings/en/caro-kann-defense.md') =>
  openingFaults({ file, markdown, starters, keys })

test('counts the written words, not the front matter nor the block markers', () => {
  assert.equal(writtenWords(page({ body: 900 })), 900)
  assert.equal(writtenWords('---\ntitle: "A b c"\n---\n\nUn deux, trois.\n\n::opening-chapter{id="advance"}\nQuatre 1.e4 c6.\n::\n'), 6)
})

test('accepts a page whose blocks follow the imported chapters', () => {
  assert.deepEqual(check(page()), [])
})

test('names the page and the chapter when a chapter has no block', () => {
  const faults = check(page({ chapters: ['advance'] }))
  assert.equal(faults.length, 1)
  assert.match(faults[0], /caro-kann-defense\.md/)
  assert.match(faults[0], /"exchange"/)
  assert.match(faults[0], /missing/)
})

test('names the page and the chapter when a block has no imported chapter', () => {
  const faults = check(page({ chapters: ['advance', 'exchange', 'panov'] }))
  assert.equal(faults.length, 1)
  assert.match(faults[0], /caro-kann-defense\.md.*"panov"|"panov".*caro-kann-defense\.md/)
})

test('fails on blocks out of the app order', () => {
  assert.match(check(page({ chapters: ['exchange', 'advance'] })).join('\n'), /order/)
})

test('fails on written text under 800 or over 1,500 words, naming the page', () => {
  assert.match(check(page({ body: 799 })).join('\n'), /caro-kann-defense\.md.*799 words/)
  assert.match(check(page({ body: 1501 })).join('\n'), /1501 words/)
  assert.deepEqual(check(page({ body: 800 })), [])
  assert.deepEqual(check(page({ body: 1500 })), [])
})

test('fails on an unknown related key and on an unknown repertoire key', () => {
  assert.match(check(page({ related: ['caro_kann_x', 'dutch'] })).join('\n'), /related.*"dutch"/)
  assert.match(check(page({ key: 'dutch' })).join('\n'), /"dutch"/)
})

test('keeps hub introductions between 150 and 300 words', () => {
  const intro = count => `---\ntitle: "Ouvertures"\n---\n\n${words(count)}\n`
  assert.deepEqual(hubIntroFaults('content/pages/fr/openings.md', intro(150)), [])
  assert.deepEqual(hubIntroFaults('content/pages/fr/openings.md', intro(300)), [])
  assert.match(hubIntroFaults('content/pages/fr/openings.md', intro(149)).join(''), /openings\.md.*149 words/)
  assert.match(hubIntroFaults('content/pages/fr/openings.md', intro(301)).join(''), /301 words/)
})
