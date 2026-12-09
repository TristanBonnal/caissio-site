import { test } from 'node:test'
import assert from 'node:assert/strict'
import { hubStartFaults, hubStartLinks } from './hub-content.mjs'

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
