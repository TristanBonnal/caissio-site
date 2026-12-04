import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { avoidedPhrases, isVoiceChecked, metaLengthFaults, articleLengthFaults } from './voice.mjs'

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

test('counts a page title with the site name the template adds, except on the home page', () => {
  const sixtyOne = 'x'.repeat(61)
  assert.deepEqual(metaLengthFaults(new Map([['meta.homeTitle', 'x'.repeat(60)]])), [])
  assert.deepEqual(metaLengthFaults(new Map([['meta.homeTitle', sixtyOne]])), ['meta.homeTitle: title is 61 characters, at most 60'])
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
