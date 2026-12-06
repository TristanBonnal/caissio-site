import assert from 'node:assert/strict'
import { test } from 'node:test'
import { toolFromSlug, toolKeys, toolSlug } from '../app/utils/tools.ts'

const locales = ['fr', 'en', 'es', 'pt-br']

test('every tool slug leads back to its tool in every language', () => {
  for (const locale of locales) {
    for (const tool of toolKeys) assert.equal(toolFromSlug(toolSlug(tool, locale), locale), tool)
  }
})

test('the slugs of one language are distinct', () => {
  for (const locale of locales) {
    assert.equal(new Set(toolKeys.map(tool => toolSlug(tool, locale))).size, toolKeys.length)
  }
})

test('the slugs are the reviewed ones (add-free-tools D1)', () => {
  assert.equal(toolSlug('quiz', 'fr'), 'quelle-ouverture-jouer')
  assert.equal(toolSlug('finder', 'en'), 'opening-name-finder')
  assert.equal(toolSlug('plan', 'es'), 'plan-de-entrenamiento')
  assert.equal(toolSlug('elo', 'pt-br'), 'calculadora-elo')
})

test('a slug from another language or an unknown one is no tool', () => {
  assert.equal(toolFromSlug('calcul-elo', 'en'), undefined)
  assert.equal(toolFromSlug('nothing', 'fr'), undefined)
  assert.equal(toolFromSlug('elo', 'fr'), undefined)
})
