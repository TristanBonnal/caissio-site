import { test } from 'node:test'
import assert from 'node:assert/strict'
import { firstDifference } from './compare-aggregates.mjs'

const committed = { month: '2026-11', leaving: { all: [{ band: 'under 1000', median: 3 }] }, openings: [{ band: 'under 1000', top: [{ name: 'Caro-Kann Defense', n: 10 }] }] }

test('finds no difference when only the repertoire figures were added', () => {
  assert.equal(firstDifference(committed, { ...committed, repertoires: { caro_kann: { bands: [] } } }), null)
})

test('names the first path whose value changed', () => {
  const rebuilt = structuredClone(committed)
  rebuilt.openings[0].top[0].n = 11
  assert.equal(firstDifference(committed, rebuilt), 'openings.0.top.0.n')
})

test('names a key the rebuilt file lost or gained', () => {
  const lost = { ...committed }
  delete lost.leaving
  assert.equal(firstDifference(committed, lost), 'leaving')
  assert.equal(firstDifference(committed, { ...committed, extra: 1 }), 'extra')
})
