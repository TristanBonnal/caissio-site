import { test } from 'node:test'
import assert from 'node:assert/strict'
import { guideQuestionFaults, hubGuideFaults, hubOpeningPaths, hubStartFaults, hubStartLinks } from './hub-content.mjs'

function page({ words = 100, links = ['/en/blog/how-to-learn-a-chess-opening/', '/en/openings/'] } = {}) {
  const linked = links.map(path => `[a link](${path})`).join(' ')
  const filler = Array.from({ length: words - 2 * links.length }, () => 'word').join(' ')
  return `---\ntitle: "Where to start"\nupdated: "2026-12-09"\n---\n\n${filler} ${linked}\n`
}

test('a where-to-start section of 80 to 150 words with its links passes', () => {
  const links = ['/en/blog/how-to-learn-a-chess-opening/', '/en/openings/']
  assert.deepEqual(hubStartFaults('tools-start.md', page({ words: 80 }), links), [])
  assert.deepEqual(hubStartFaults('tools-start.md', page({ words: 150 }), links), [])
})

test('a where-to-start section outside 80 to 150 words fails with its count', () => {
  const links = ['/en/openings/']
  assert.deepEqual(hubStartFaults('blog-start.md', page({ words: 79, links }), links), ['blog-start.md: 79 words, 80 to 150 expected'])
  assert.deepEqual(hubStartFaults('blog-start.md', page({ words: 151, links }), links), ['blog-start.md: 151 words, 80 to 150 expected'])
})

test('a where-to-start section names each link it lacks', () => {
  const markdown = page({ links: ['/en/openings/'] })
  assert.deepEqual(hubStartFaults('tools-start.md', markdown, ['/en/blog/how-to-learn-a-chess-opening/', '/en/openings/']), [
    'tools-start.md: does not link /en/blog/how-to-learn-a-chess-opening/',
  ])
})

test('the tools page points to the opening guide and the hub, the blog to the analysis guide too', () => {
  assert.deepEqual(hubStartLinks('tools', 'es'), ['/es/blog/como-aprender-una-apertura-de-ajedrez/', '/es/aperturas/'])
  assert.deepEqual(hubStartLinks('blog', 'fr'), ['/blog/apprendre-une-ouverture-aux-echecs/', '/blog/analyser-ses-parties-d-echecs/', '/ouvertures/'])
  assert.deepEqual(hubStartLinks('blog', 'de'), ['/de/blog/schacheroeffnung-lernen/', '/de/blog/schachpartien-analysieren/', '/de/eroeffnungen/'])
})

const openingPaths = ['caro-kann-defense', 'french-defense', 'italian-game', 'london-system', 'ruy-lopez', 'queens-gambit', 'queens-gambit-declined', 'slav-defense', 'english-opening', 'sicilian-najdorf', 'open-games-1-e4-e5', '1-e4-alapin-and-advance']
  .map(slug => `/en/openings/${slug}/`)

function questions(count) {
  return Array.from({ length: count }, (_, index) => `  - q: "Question ${index}?"\n    a: "Answer ${index}."`).join('\n')
}

function hubGuide({ words = 400, links = openingPaths, faq = 3 } = {}) {
  const linked = links.map(path => `[an opening](${path})`).join(' ')
  const filler = Array.from({ length: words - 2 * links.length }, () => 'word').join(' ')
  return `---
title: "Openings guide"
updated: "2026-12-09"
faq:
${questions(faq)}
---

${filler} ${linked}
`
}

test('a hub guide of 300 to 500 words linking its 12 openings, with 3 to 5 questions, passes', () => {
  assert.deepEqual(hubGuideFaults('openings-guide.md', hubGuide({ words: 300 }), openingPaths), [])
  assert.deepEqual(hubGuideFaults('openings-guide.md', hubGuide({ words: 500, faq: 5 }), openingPaths), [])
})

test('a hub guide outside 300 to 500 words fails with its count', () => {
  assert.deepEqual(hubGuideFaults('openings-guide.md', hubGuide({ words: 299 }), openingPaths), ['openings-guide.md: 299 words, 300 to 500 expected'])
  assert.deepEqual(hubGuideFaults('openings-guide.md', hubGuide({ words: 501 }), openingPaths), ['openings-guide.md: 501 words, 300 to 500 expected'])
})

test('a hub guide names each opening it does not link and a wrong number of questions', () => {
  assert.deepEqual(hubGuideFaults('openings-guide.md', hubGuide({ links: openingPaths.slice(1), faq: 2 }), openingPaths), [
    'openings-guide.md: does not link /en/openings/caro-kann-defense/',
    'openings-guide.md: 2 questions, 3 to 5 expected',
  ])
})

test('the opening pages of a hub are built from the slugs of its language', () => {
  assert.deepEqual(hubOpeningPaths('fr', ['caro-kann']), ['/ouvertures/caro-kann/'])
  assert.deepEqual(hubOpeningPaths('pt-br', ['defesa-eslava']), ['/pt-br/aberturas/defesa-eslava/'])
})

test('the learning guide wants 3 to 5 questions', () => {
  const article = count => `---
title: "How to learn chess openings"
${count ? `faq:
${questions(count)}
` : ''}---

Body.
`
  assert.deepEqual(guideQuestionFaults('guide.md', article(4)), [])
  assert.deepEqual(guideQuestionFaults('guide.md', article(0)), ['guide.md: 0 questions, 3 to 5 expected'])
  assert.deepEqual(guideQuestionFaults('guide.md', article(6)), ['guide.md: 6 questions, 3 to 5 expected'])
})
