import { test } from 'node:test'
import assert from 'node:assert/strict'
import { xDefaultHref, withXDefault, alternatesInHtml } from '../app/utils/x-default.ts'

const site = 'https://caissio.app'

function alternates(entries) {
  return Object.entries(entries).map(([hreflang, path]) => ({ hreflang, href: `${site}${path}` }))
}

test('points x-default to the English version when one exists', () => {
  assert.equal(xDefaultHref(alternates({ 'fr': '/', 'en': '/en/', 'es': '/es/', 'pt-BR': '/pt-br/' })), `${site}/en/`)
})

test('points x-default to the French version when there is no English one', () => {
  assert.equal(xDefaultHref(alternates({ fr: '/blog/ouverture/', es: '/es/blog/apertura/' })), `${site}/blog/ouverture/`)
})

test('points x-default of an article in French only to that article', () => {
  assert.equal(xDefaultHref(alternates({ fr: '/blog/ouverture/' })), `${site}/blog/ouverture/`)
})

test('follows translated paths', () => {
  const about = alternates({ 'fr': '/a-propos/', 'en': '/en/about/', 'es': '/es/acerca-de/', 'pt-BR': '/pt-br/sobre/' })
  assert.equal(xDefaultHref(about), `${site}/en/about/`)
})

test('has no target without an English or a French version', () => {
  assert.equal(xDefaultHref(alternates({ es: '/es/blog/apertura/' })), undefined)
})

test('replaces the x-default the i18n module points to French', () => {
  const links = alternates({ 'x-default': '/', 'fr': '/', 'en': '/en/', 'es': '/es/' })
  assert.deepEqual(withXDefault(links), alternates({ 'x-default': '/en/', 'fr': '/', 'en': '/en/', 'es': '/es/' }))
})

test('adds x-default when the page has an English version but no French one', () => {
  const links = alternates({ en: '/en/blog/opening/', es: '/es/blog/apertura/' })
  assert.deepEqual(withXDefault(links), [...links, { hreflang: 'x-default', href: `${site}/en/blog/opening/` }])
})

test('leaves alternates without an English or a French version as they are', () => {
  const links = alternates({ es: '/es/blog/apertura/' })
  assert.deepEqual(withXDefault(links), links)
})

test('reads the alternates a rendered page declares in its head', () => {
  const html = '<html><head><link rel="canonical" href="https://caissio.app/es/blog/apertura/">'
    + '<link rel="alternate" href="https://caissio.app/en/blog/opening/" hreflang="x-default">'
    + '<link hreflang="es" rel="alternate" href="https://caissio.app/es/blog/apertura/">'
    + '<link rel="alternate" type="application/rss+xml" href="/feed.xml">'
    + '</head><body><link rel="alternate" href="https://caissio.app/" hreflang="fr"></body></html>'
  assert.deepEqual(alternatesInHtml(html), alternates({ 'x-default': '/en/blog/opening/', 'es': '/es/blog/apertura/' }))
})
