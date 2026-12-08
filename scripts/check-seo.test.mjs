import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseHead, parseSitemap, pageFaults, sitemapFaults } from './check-seo.mjs'

const site = 'https://caissio.app'

function page({ title, alternates = {}, body = '' }) {
  const links = Object.entries(alternates)
    .map(([hreflang, path]) => `<link rel="alternate" href="${site}${path}" hreflang="${hreflang}">`)
    .join('')
  return `<!DOCTYPE html><html><head><title>${title}</title>${links}</head><body>${body}</body></html>`
}

const homeAlternates = { 'x-default': '/en/', 'fr': '/', 'en': '/en/', 'es': '/es/', 'pt-BR': '/pt-br/', 'de': '/de/' }
const keyPoints = '<section data-key-points><h2>Key points</h2><ul><li>One.</li><li>Two.</li><li>Three.</li></ul></section>'

test('reads the title, decoding entities, and the alternates whatever the attribute order', () => {
  const html = '<head><title>Apprendre ses ouvertures d&#x27;échecs | Caïssio</title>'
    + '<link hreflang="en" rel="alternate" href="https://caissio.app/en/"><link rel="canonical" href="https://caissio.app/"></head>'
  assert.deepEqual(parseHead(html), {
    title: 'Apprendre ses ouvertures d\'échecs | Caïssio',
    alternates: [{ hreflang: 'en', href: 'https://caissio.app/en/' }],
  })
})

test('accepts a page title of at most 60 characters ending with Caïssio', () => {
  const html = page({ title: 'Privacy policy | Caïssio', alternates: { 'x-default': '/en/privacy/', 'fr': '/privacy/', 'en': '/en/privacy/' } })
  assert.deepEqual(pageFaults(`${site}/en/privacy/`, parseHead(html), html), [])
})

test('refuses a title over 60 characters or not ending with Caïssio', () => {
  const long = page({ title: `${'x'.repeat(51)} | Caïssio`, alternates: { 'x-default': '/en/privacy/', 'en': '/en/privacy/' } })
  assert.deepEqual(pageFaults(`${site}/en/privacy/`, parseHead(long), long), ['title is 61 characters, at most 60'])
  const brandFirst = page({ title: 'Caïssio: privacy policy', alternates: { 'x-default': '/en/privacy/', 'en': '/en/privacy/' } })
  assert.deepEqual(pageFaults(`${site}/en/privacy/`, parseHead(brandFirst), brandFirst), ['title does not end with "Caïssio"'])
})

test('wants the home title to hold its language\'s search phrase within 40 characters', () => {
  const good = page({ title: 'Apprendre ses ouvertures d&#x27;échecs, pour de bon | Caïssio', alternates: homeAlternates })
  assert.deepEqual(pageFaults(`${site}/`, parseHead(good), good), [])
  const english = page({ title: 'Chess Opening Trainer with Spaced Repetition | Caïssio', alternates: homeAlternates })
  assert.deepEqual(pageFaults(`${site}/en/`, parseHead(english), english), [])
  const late = page({ title: 'Caïssio : app pour vos ouvertures d&#x27;échecs | Caïssio', alternates: homeAlternates })
  assert.deepEqual(pageFaults(`${site}/`, parseHead(late), late), ['home title lacks "ouvertures d\'échecs" within its first 40 characters'])
  const spanish = page({ title: 'Entrena tus aperturas de ajedrez sin olvidarlas | Caïssio', alternates: homeAlternates })
  assert.deepEqual(pageFaults(`${site}/es/`, parseHead(spanish), spanish), [])
  const portuguese = page({ title: 'Repetição espaçada para xadrez | Caïssio', alternates: homeAlternates })
  assert.deepEqual(pageFaults(`${site}/pt-br/`, parseHead(portuguese), portuguese), ['home title lacks "aberturas de xadrez" within its first 40 characters'])
  const german = page({ title: 'Schacheröffnungen lernen mit Spaced Repetition | Caïssio', alternates: homeAlternates })
  assert.deepEqual(pageFaults(`${site}/de/`, parseHead(german), german), [])
  const germanLate = page({ title: 'Spaced Repetition für deine Schacheröffnungen | Caïssio', alternates: homeAlternates })
  assert.deepEqual(pageFaults(`${site}/de/`, parseHead(germanLate), germanLate), ['home title lacks "Schacheröffnungen" within its first 40 characters'])
})

test('wants x-default on the English version when there is one, on the French one otherwise', () => {
  const toFrench = page({ title: 'Blog | Caïssio', alternates: { 'x-default': '/blog/', 'fr': '/blog/', 'en': '/en/blog/' } })
  assert.deepEqual(pageFaults(`${site}/blog/`, parseHead(toFrench), toFrench), [`x-default is ${site}/blog/, expected ${site}/en/blog/`])
  const frenchOnly = page({ title: 'Ouverture | Caïssio', alternates: { 'x-default': '/blog/ouverture/', 'fr': '/blog/ouverture/' } })
  assert.deepEqual(pageFaults(`${site}/blog/ouverture/`, parseHead(frenchOnly), frenchOnly + keyPoints), [])
  const missing = page({ title: 'Opening | Caïssio', alternates: { en: '/en/blog/opening/', es: '/es/blog/apertura/' } })
  assert.deepEqual(pageFaults(`${site}/en/blog/opening/`, parseHead(missing), missing + keyPoints), [`x-default is missing, expected ${site}/en/blog/opening/`])
})

test('wants a key points box with its items on every article', () => {
  const alternates = { 'x-default': '/en/blog/opening/', 'en': '/en/blog/opening/' }
  const withBox = page({ title: 'Opening | Caïssio', alternates, body: keyPoints })
  assert.deepEqual(pageFaults(`${site}/en/blog/opening/`, parseHead(withBox), withBox), [])
  const without = page({ title: 'Opening | Caïssio', alternates, body: '<p>Text</p>' })
  assert.deepEqual(pageFaults(`${site}/en/blog/opening/`, parseHead(without), without), ['article has no key points box'])
  const listing = page({ title: 'Blog | Caïssio', alternates: { 'x-default': '/en/blog/', 'en': '/en/blog/' } })
  assert.deepEqual(pageFaults(`${site}/en/blog/`, parseHead(listing), listing), [])
})

const sitemap = `<?xml version="1.0" encoding="UTF-8"?><urlset>
  <url>
    <loc>https://caissio.app/es/</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="https://caissio.app/" />
    <xhtml:link rel="alternate" hreflang="en" href="https://caissio.app/en/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="https://caissio.app/" />
  </url>
  <url>
    <loc>https://caissio.app/es/blog/</loc>
  </url>
</urlset>`

test('reads the sitemap URLs and their alternates', () => {
  assert.deepEqual(parseSitemap(sitemap), [
    {
      loc: 'https://caissio.app/es/',
      alternates: [
        { hreflang: 'fr', href: 'https://caissio.app/' },
        { hreflang: 'en', href: 'https://caissio.app/en/' },
        { hreflang: 'x-default', href: 'https://caissio.app/' },
      ],
    },
    { loc: 'https://caissio.app/es/blog/', alternates: [] },
  ])
})

test('wants the sitemap x-default to be the page\'s', () => {
  const [entry] = parseSitemap(sitemap)
  const head = parseHead(page({ title: 'x | Caïssio', alternates: homeAlternates }))
  assert.deepEqual(sitemapFaults(entry, head), [`sitemap x-default is ${site}/, the page declares ${site}/en/`])
  const agreeing = { ...entry, alternates: entry.alternates.map(link => link.hreflang === 'x-default' ? { ...link, href: `${site}/en/` } : link) }
  assert.deepEqual(sitemapFaults(agreeing, head), [])
})
