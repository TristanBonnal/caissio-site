import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  themeStorageKey,
  storedTheme,
  nextTheme,
  themeColorContents,
  themeColorMetas,
  themeHeadScript,
} from '../app/utils/theme.ts'

test('reads only a valid stored theme', () => {
  assert.equal(storedTheme('dark'), 'dark')
  assert.equal(storedTheme('light'), 'light')
  assert.equal(storedTheme(null), null)
  assert.equal(storedTheme('blue'), null)
  assert.equal(storedTheme(''), null)
})

test('switching against the system stores the choice', () => {
  assert.deepEqual(nextTheme('light', false), { theme: 'dark', store: true })
  assert.deepEqual(nextTheme('dark', true), { theme: 'light', store: true })
})

test('switching back to the system theme forgets the choice', () => {
  assert.deepEqual(nextTheme('dark', false), { theme: 'light', store: false })
  assert.deepEqual(nextTheme('light', true), { theme: 'dark', store: false })
})

test('the browser colour follows a chosen theme, and the system without a choice', () => {
  assert.deepEqual(themeColorContents('dark'), { light: '#0B2230', dark: '#0B2230' })
  assert.deepEqual(themeColorContents('light'), { light: '#FBF2EB', dark: '#FBF2EB' })
  assert.deepEqual(themeColorContents(null), { light: '#FBF2EB', dark: '#0B2230' })
})

test('the theme-color metas keep their media, with the chosen colour', () => {
  assert.deepEqual(themeColorMetas('dark'), [
    { name: 'theme-color', content: '#0B2230', media: '(prefers-color-scheme: light)' },
    { name: 'theme-color', content: '#0B2230', media: '(prefers-color-scheme: dark)' },
  ])
  assert.deepEqual(themeColorMetas(null).map(meta => meta.content), ['#FBF2EB', '#0B2230'])
})

let fakeParsed = () => {}

function fakeDocument(stored, { storageThrows = false } = {}) {
  const attributes = new Map()
  const metas = [
    { media: '(prefers-color-scheme: light)', content: '#FBF2EB' },
    { media: '(prefers-color-scheme: dark)', content: '#0B2230' },
  ].map(meta => ({ ...meta, getAttribute: name => meta[name], setAttribute(name, value) { this[name] = value } }))
  // The script runs in <head> before the metas exist: they appear when the document is parsed.
  const listeners = []
  let parsed = false
  const document = {
    documentElement: { setAttribute: (name, value) => attributes.set(name, value) },
    querySelectorAll: selector => (parsed && selector === 'meta[name="theme-color"]' ? metas : []),
    addEventListener: (type, listener) => { if (type === 'DOMContentLoaded') listeners.push(listener) },
  }
  fakeParsed = () => {
    parsed = true
    listeners.forEach(listener => listener())
  }
  const localStorage = {
    getItem(key) {
      if (storageThrows) throw new Error('SecurityError')
      return key === themeStorageKey ? stored : null
    },
  }
  return { document, localStorage, attributes, metas }
}

function runHeadScript(fake) {
  new Function('document', 'localStorage', themeHeadScript)(fake.document, fake.localStorage)
  fakeParsed()
}

test('the head script applies a stored theme before paint', () => {
  const fake = fakeDocument('dark')
  runHeadScript(fake)
  assert.equal(fake.attributes.get('data-theme'), 'dark')
  assert.deepEqual(fake.metas.map(meta => meta.content), ['#0B2230', '#0B2230'])
})

test('the head script leaves the system theme without a valid choice', () => {
  for (const stored of [null, 'blue']) {
    const fake = fakeDocument(stored)
    runHeadScript(fake)
    assert.equal(fake.attributes.has('data-theme'), false)
    assert.deepEqual(fake.metas.map(meta => meta.content), ['#FBF2EB', '#0B2230'])
  }
})

test('the head script survives blocked storage', () => {
  const fake = fakeDocument('dark', { storageThrows: true })
  assert.doesNotThrow(() => runHeadScript(fake))
  assert.equal(fake.attributes.has('data-theme'), false)
})
