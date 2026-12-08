import assert from 'node:assert/strict'
import { test } from 'node:test'
import { toolFromSlug, toolGuide, toolKeys, toolPath, toolSlug } from '../app/utils/tools.ts'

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

test('a tool\'s path sits under its language\'s tools page', () => {
  assert.equal(toolPath('quiz', 'fr'), '/outils/quelle-ouverture-jouer/')
  assert.equal(toolPath('elo', 'es'), '/es/herramientas/calculadora-elo/')
  assert.equal(toolPath('plan', 'pt-br'), '/pt-br/ferramentas/plano-de-treino/')
  assert.equal(toolPath('finder', 'de'), '/de/tools/eroeffnung-finden/')
})

test('each tool\'s guide is an article in every language (improve-tool-linking D2)', async () => {
  const { readdir, readFile } = await import('node:fs/promises')
  for (const locale of ['fr', 'en', 'es', 'pt-br', 'de']) {
    const directory = new URL(`../content/blog/${locale}/`, import.meta.url)
    const keys = await Promise.all((await readdir(directory)).map(async file => /translationKey: "([^"]+)"/.exec(await readFile(new URL(file, directory), 'utf8'))?.[1]))
    for (const tool of toolKeys) assert.ok(keys.includes(toolGuide(tool)), `${tool} guide ${toolGuide(tool)} missing in ${locale}`)
  }
  assert.equal(toolGuide('quiz'), 'guide-opening')
  assert.equal(toolGuide('finder'), 'guide-analysis')
  assert.equal(toolGuide('plan'), 'guide-improve')
  assert.equal(toolGuide('elo'), 'guide-improve')
})
