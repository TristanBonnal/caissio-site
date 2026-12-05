import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { avoidedPhrases, isVoiceChecked, metaLengthFaults, articleLengthFaults, takeawaysOf, takeawaysFaults } from './voice.mjs'

test('finds an avoided phrase whatever its case and accents', () => {
  assert.deepEqual(avoidedPhrases('Une méthode RÉVOLUTIONNAIRE pour vos ouvertures', ['révolutionnaire']), ['révolutionnaire'])
  assert.deepEqual(avoidedPhrases('Une méthode revolutionnaire', ['révolutionnaire']), ['révolutionnaire'])
  assert.deepEqual(avoidedPhrases('Take your game to the Next Level.', ['next level']), ['next level'])
})

test('matches whole words only', () => {
  assert.deepEqual(avoidedPhrases('Ultimately, the line holds.', ['ultimate']), [])
  assert.deepEqual(avoidedPhrases('Le Gambit Dame et la Française', ['ta']), [])
  assert.deepEqual(avoidedPhrases("Vous connaissez ta ligne ?", ['ta']), ['ta'])
  assert.deepEqual(avoidedPhrases('A game-changer, really', ['game-changer']), ['game-changer'])
})

test('treats typographic and straight apostrophes alike', () => {
  assert.deepEqual(avoidedPhrases('N’attendez plus', ["n'attendez plus"]), ["n'attendez plus"])
})

test('lists every avoided phrase a text contains', () => {
  assert.deepEqual(avoidedPhrases('Boostez vos ouvertures, une app ultime', ['ultime', 'boostez', 'puissant']), ['ultime', 'boostez'])
})

test('checks the voice of site copy but not of legal pages or alt texts', () => {
  for (const key of ['hero.title', 'features.items.training.text', 'faq.items[2].a', 'meta.homeDescription', 'notFound.text']) {
    assert.equal(isVoiceChecked(key), true, key)
  }
  for (const key of ['legal.licenseText', 'privacy.title', 'meta.legalDescription', 'meta.privacyTitle', 'features.items.training.alt', 'hero.phoneAlt', 'cta.badgeAlt']) {
    assert.equal(isVoiceChecked(key), false, key)
  }
})

test('counts every page title with the site name the template adds, the home page\'s too', () => {
  assert.deepEqual(metaLengthFaults(new Map([['meta.homeTitle', 'x'.repeat(50)]])), [])
  assert.deepEqual(metaLengthFaults(new Map([['meta.homeTitle', 'x'.repeat(51)]])), ['meta.homeTitle: title is 61 characters with " | Caïssio", at most 60'])
  assert.deepEqual(metaLengthFaults(new Map([['meta.blogTitle', 'x'.repeat(50)]])), [])
  assert.deepEqual(metaLengthFaults(new Map([['meta.blogTitle', 'x'.repeat(51)]])), ['meta.blogTitle: title is 61 characters with " | Caïssio", at most 60'])
})

test('limits meta descriptions to 155 characters', () => {
  assert.deepEqual(metaLengthFaults(new Map([['meta.homeDescription', 'x'.repeat(155)]])), [])
  assert.deepEqual(metaLengthFaults(new Map([['meta.homeDescription', 'x'.repeat(156)]])), ['meta.homeDescription: description is 156 characters, at most 155'])
  assert.deepEqual(metaLengthFaults(new Map([['features.items.training.text', 'x'.repeat(300)]])), [])
})

test('limits an article title with the site name and its description', () => {
  assert.deepEqual(articleLengthFaults({ title: 'x'.repeat(50), description: 'x'.repeat(155) }), [])
  assert.deepEqual(articleLengthFaults({ title: 'x'.repeat(51), description: 'x'.repeat(156) }), [
    'title is 61 characters with " | Caïssio", at most 60',
    'description is 156 characters, at most 155',
  ])
})

test('the voice guide lists every avoided phrase of its language', async () => {
  const guide = await readFile(new URL('../docs/voice.md', import.meta.url), 'utf8')
  const avoid = JSON.parse(await readFile(new URL('../content/voice-avoid.json', import.meta.url), 'utf8'))
  const sections = guide.split(/^## /m).slice(1)
  for (const [locale, phrases] of Object.entries(avoid)) {
    const section = sections.find(text => text.split('\n')[0].includes(`(${locale})`))
    assert.ok(section, `no section for ${locale}`)
    for (const phrase of phrases) assert.ok(section.includes(`"${phrase}"`), `${locale}: "${phrase}" missing from the guide`)
  }
})

const article = takeaways => `---
title: "How to learn a chess opening"
description: "A method."
date: "2026-12-04"
${takeaways}translationKey: "guide-opening"
---

Body.
`

test('reads the key points of an article\'s front matter', () => {
  assert.deepEqual(takeawaysOf(article('takeaways:\n  - "Pick few lines: one answer to each."\n  - Learn whole variations.\n  - \'Review them at the right time.\'\n')), [
    'Pick few lines: one answer to each.',
    'Learn whole variations.',
    'Review them at the right time.',
  ])
  assert.equal(takeawaysOf(article('')), undefined)
})

test('wants 3 to 5 key points of at most 160 characters', () => {
  const point = 'x'.repeat(160)
  assert.deepEqual(takeawaysFaults([point, point, point]), [])
  assert.deepEqual(takeawaysFaults([point, point, point, point, point]), [])
  assert.deepEqual(takeawaysFaults(undefined), ['no key points (takeaways), 3 to 5 expected'])
  assert.deepEqual(takeawaysFaults([point, point]), ['2 key points, 3 to 5 expected'])
  assert.deepEqual(takeawaysFaults([point, point, point, point, point, point]), ['6 key points, 3 to 5 expected'])
  assert.deepEqual(takeawaysFaults([point, `${point}y`, point]), ['key point 2 is 161 characters, at most 160'])
})
