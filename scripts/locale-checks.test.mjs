import { test } from 'node:test'
import assert from 'node:assert/strict'
import { missingKeyFaults, typographyFaults } from './locale-checks.mjs'

const messages = entries => new Map(entries)

test('a key missing in German fails naming the key and de', () => {
  const messagesByLocale = {
    'fr': messages([['hero.title', 'Titre'], ['hero.text', 'Texte']]),
    'en': messages([['hero.title', 'Title'], ['hero.text', 'Text']]),
    'es': messages([['hero.title', 'Título'], ['hero.text', 'Texto']]),
    'pt-br': messages([['hero.title', 'Título'], ['hero.text', 'Texto']]),
    'de': messages([['hero.title', 'Titel']]),
  }
  assert.deepEqual(missingKeyFaults(messagesByLocale), ['de: missing key "hero.text"'])
})

test('an empty German string fails too', () => {
  const messagesByLocale = {
    fr: messages([['hero.title', 'Titre']]),
    de: messages([['hero.title', ' ']]),
  }
  assert.deepEqual(missingKeyFaults(messagesByLocale), ['de: empty key "hero.title"'])
})

test('German typography: no space before punctuation', () => {
  assert.deepEqual(typographyFaults('de', 'Bereit? Los: spiel!'), [])
  assert.equal(typographyFaults('de', 'Bereit ? Los : spiel !').length, 3)
})

test('German typography: „ “ quotation marks, not French or English ones', () => {
  assert.deepEqual(typographyFaults('de', 'Die „Spanische Partie“ ist alt.'), [])
  assert.equal(typographyFaults('de', 'Die « Spanische Partie » ist alt.').length, 2)
  assert.equal(typographyFaults('de', 'Die “Spanische Partie” ist alt.').length, 2)
  assert.equal(typographyFaults('de', 'Die "Spanische Partie" ist alt.').length, 2)
})

test('German typography ignores URLs and leaves other languages alone', () => {
  assert.deepEqual(typographyFaults('de', 'Siehe https://caissio.app/de/?a=1 dazu.'), [])
  assert.deepEqual(typographyFaults('en', 'The "Spanish" opening ?'), [])
})

test('French typography still wants no-break spaces', () => {
  assert.deepEqual(typographyFaults('fr', 'Prêt\u202F? «\u00A0Oui\u00A0»'), [])
  assert.equal(typographyFaults('fr', 'Prêt ? « Oui »').length, 3)
})
