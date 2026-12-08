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

test('opens the store in German from German pages', () => {
  assert.equal(new URL(playStoreLink(store, 'de', 'hero')).searchParams.get('hl'), 'de')
})

test('falls back to English for an unknown locale', () => {
  assert.equal(new URL(playStoreLink(store, 'it', 'hero')).searchParams.get('hl'), 'en')
})

test('links to the open testing opt-in page while the production release waits', () => {
  const url = new URL(playStoreLink({ ...store, openTesting: true }, 'fr', 'header'))
  assert.equal(`${url.origin}${url.pathname}`, 'https://play.google.com/apps/testing/fr.tristan.caissio')
  assert.equal(url.searchParams.get('hl'), 'fr')
})

test('measures presses on the open testing link like on the store link', () => {
  assert.equal(playStorePlacement(playStoreLink({ ...store, openTesting: true }, 'en', 'sticky')), 'sticky')
})

test('names the repertoire a call to action is about in the referrer content', () => {
  const url = new URL(playStoreLink(store, 'en', 'opening-slav', 'slav'))
  assert.equal(url.searchParams.get('referrer'), 'utm_source=caissio.app&utm_medium=site&utm_campaign=opening-slav&utm_content=slav')
  const french = new URL(playStoreLink(store, 'fr', 'opening-caro-kann', 'caro_kann'))
  assert.equal(french.searchParams.get('hl'), 'fr')
  const referrer = new URLSearchParams(french.searchParams.get('referrer'))
  assert.equal(referrer.get('utm_campaign'), 'opening-caro-kann')
  assert.equal(referrer.get('utm_content'), 'caro_kann')
})

test('adds no content to other placements', () => {
  const referrer = new URLSearchParams(new URL(playStoreLink(store, 'en', 'hero')).searchParams.get('referrer'))
  assert.equal(referrer.has('utm_content'), false)
})

test('keeps the content on the open testing link', () => {
  const url = new URL(playStoreLink({ ...store, openTesting: true }, 'en', 'opening-slav', 'slav'))
  assert.equal(new URLSearchParams(url.searchParams.get('referrer')).get('utm_content'), 'slav')
})

test('joins several repertoire keys into the referrer content, in order', () => {
  const url = new URL(playStoreLink(store, 'en', 'tool-quiz', ['london', 'caro_kann', 'slav']))
  const referrer = new URLSearchParams(url.searchParams.get('referrer'))
  assert.equal(referrer.get('utm_campaign'), 'tool-quiz')
  assert.equal(referrer.get('utm_content'), 'london,caro_kann,slav')
})

test('adds no content for an empty list of keys', () => {
  const referrer = new URLSearchParams(new URL(playStoreLink(store, 'en', 'tool-quiz', [])).searchParams.get('referrer'))
  assert.equal(referrer.has('utm_content'), false)
})
