import { test } from 'node:test'
import assert from 'node:assert/strict'
import { staleComparisonWarning } from './comparison-content.mjs'

const today = new Date('2026-12-08T12:00:00Z')
const daysBefore = days => new Date(today.getTime() - days * 86_400_000).toISOString().slice(0, 10)
const article = (fields) => `---
title: "Apps"
${fields}
---

Body.`

test('warns about a comparison whose facts were checked more than 180 days ago', () => {
  const warning = staleComparisonWarning({ file: 'content/blog/de/eroeffnungstrainer-apps.md', markdown: article(`date: "2026-01-01"\nupdated: "${daysBefore(200)}"\ntranslationKey: "app-comparison"`), today })
  assert.match(warning, /content\/blog\/de\/eroeffnungstrainer-apps\.md/)
  assert.match(warning, /200 days/)
})

test('stays quiet within 180 days', () => {
  assert.equal(staleComparisonWarning({ file: 'x.md', markdown: article(`updated: "${daysBefore(180)}"\ntranslationKey: "app-comparison"`), today }), null)
})

test('falls back to the publication date when the article has no updated date', () => {
  assert.match(staleComparisonWarning({ file: 'x.md', markdown: article(`date: "${daysBefore(181)}"\ntranslationKey: "app-comparison"`), today }), /181 days/)
})

test('ignores other articles, however old', () => {
  assert.equal(staleComparisonWarning({ file: 'x.md', markdown: article(`date: "2020-01-01"\ntranslationKey: "fsrs-vs-sm-2"`), today }), null)
})
