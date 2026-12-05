import { test } from 'node:test'
import assert from 'node:assert/strict'
import { playStoreLink } from '../app/utils/play-store-link.ts'
import { playStorePlacement } from '../app/utils/measurement.ts'

const store = { packageName: 'fr.tristan.caissio', openTesting: false }

test('links to the store listing with the locale and the install referrer', () => {
  const url = new URL(playStoreLink(store, 'pt-br', 'hero'))
  assert.equal(`${url.origin}${url.pathname}`, 'https://play.google.com/store/apps/details')
  assert.equal(url.searchParams.get('id'), 'fr.tristan.caissio')
  assert.equal(url.searchParams.get('hl'), 'pt-BR')
  assert.equal(new URLSearchParams(url.searchParams.get('referrer')).get('utm_campaign'), 'hero')
})

test('falls back to English for an unknown locale', () => {
  assert.equal(new URL(playStoreLink(store, 'de', 'hero')).searchParams.get('hl'), 'en')
})

test('links to the open testing opt-in page while the production release waits', () => {
  const url = new URL(playStoreLink({ ...store, openTesting: true }, 'fr', 'header'))
  assert.equal(`${url.origin}${url.pathname}`, 'https://play.google.com/apps/testing/fr.tristan.caissio')
  assert.equal(url.searchParams.get('hl'), 'fr')
})

test('measures presses on the open testing link like on the store link', () => {
  assert.equal(playStorePlacement(playStoreLink({ ...store, openTesting: true }, 'en', 'sticky')), 'sticky')
})
