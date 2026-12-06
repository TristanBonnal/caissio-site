import { test } from 'node:test'
import assert from 'node:assert/strict'
import { studyFaults } from './study-content.mjs'

const study = {
  counts: { kept: { total: 5123456 } },
  leaving: { blitz: [{ band: 'under 1000', n: 10, tooFew: true }, { band: '1000-1199', n: 5000, median: 4, q1: 3, q3: 6 }] },
  leaverScore: { all: [{ band: '1000-1199', n: 9000, score: 47.6, low: 46.5, high: 48.7 }] },
}
const markdown = body => `---
title: "A study"
study: opening-depth-2026-11
takeaways:
  - "At 1000-1199, blitz games leave the book on move 4."
  - "The player who leaves first scores 47.6 %."
  - "Based on 5,123,456 games of November 2026."
---

${body}`

test('accepts figures read from the aggregates and complete chart blocks', () => {
  const body = 'Games leave on move :study-value{of="leaving.blitz.1.median"}.\n\n::study-chart{chart="leaving" title="T" alt="A"}\n::'
  assert.deepEqual(studyFaults({ file: 'en/x.md', markdown: markdown(body), study, locale: 'en' }), [])
})

test('refuses a figure the aggregates do not hold or report as too few games', () => {
  const faults = studyFaults({ file: 'en/x.md', markdown: markdown(':study-value{of="leaving.blitz.7.median"} and :study-value{of="leaving.blitz.0.median"}'), study, locale: 'en' })
  assert.equal(faults.length, 2)
  assert.match(faults[0], /leaving\.blitz\.7\.median/)
})

test('refuses a chart block without its title or finding, or of an unknown chart', () => {
  const faults = studyFaults({ file: 'en/x.md', markdown: markdown('::study-chart{chart="leaving" title="T"}\n::\n\n::study-chart{chart="pie" title="T" alt="A"}\n::'), study, locale: 'en' })
  assert.equal(faults.length, 2)
})

test('refuses a number in the key points that the aggregates do not hold', () => {
  const wrong = markdown('').replace('47.6 %', '48 %')
  const faults = studyFaults({ file: 'en/x.md', markdown: wrong, study, locale: 'en' })
  assert.equal(faults.length, 1)
  assert.match(faults[0], /"48"/)
})

test('reads key point numbers in the page language', () => {
  const french = markdown('').replace('47.6 %', '47,6 %').replace('5,123,456', '5 123 456')
  assert.deepEqual(studyFaults({ file: 'fr/x.md', markdown: french, study, locale: 'fr' }), [])
})
