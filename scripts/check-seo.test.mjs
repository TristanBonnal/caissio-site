import { test } from 'node:test'
import assert from 'node:assert/strict'
import { faviconFaults, orphanToolFaults, parseHead, parseSitemap, pageFaults, sitemapFaults, unlinkedOpeningFaults } from './check-seo.mjs'

const site = 'https://caissio.app'

const goodDescription = 'Pick few lines, know what each move is for, learn whole variations and review them at the right time: a method for this week.'

function page({ title, alternates = {}, body = '', ogLocales = ['fr_FR', 'en_US'], description = goodDescription }) {
  const links = Object.entries(alternates)
    .map(([hreflang, path]) => `<link rel="alternate" href="${site}${path}" hreflang="${hreflang}">`)
    .join('')
  const metas = ogLocales
    .map((locale, index) => `<meta property="${index === 0 ? 'og:locale' : 'og:locale:alternate'}" content="${locale}">`)
    .join('')
  const describe = description === null ? '' : `<meta name="description" content="${description}">`
  return `<!DOCTYPE html><html><head><title>${title}</title>${describe}${links}${metas}</head><body>${body}</body></html>`
}

const homeAlternates = { 'x-default': '/en/', 'fr': '/', 'en': '/en/', 'es': '/es/', 'pt-BR': '/pt-br/', 'de': '/de/' }
const keyPoints = '<section data-key-points><h2>Key points</h2><ul><li>One.</li><li>Two.</li><li>Three.</li></ul></section>'

test('reads the title, the description, decoding entities, and the alternates whatever the attribute order', () => {
  const html = '<head><title>Apprendre ses ouvertures d&#x27;échecs | Caïssio</title>'
    + '<meta content="Vos ouvertures d&#x27;échecs" name="description">'
    + '<link hreflang="en" rel="alternate" href="https://caissio.app/en/"><link rel="canonical" href="https://caissio.app/"></head>'
  assert.deepEqual(parseHead(html), {
    title: 'Apprendre ses ouvertures d\'échecs | Caïssio',
    description: 'Vos ouvertures d\'échecs',
    alternates: [{ hreflang: 'en', href: 'https://caissio.app/en/' }],
    ogLocales: [],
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

test('wants og:locale and its alternates as language_TERRITORY', () => {
  const alternates = { 'x-default': '/en/privacy/', 'fr': '/privacy/', 'en': '/en/privacy/' }
  const good = page({ title: 'Privacy policy | Caïssio', alternates, ogLocales: ['en_US', 'fr_FR', 'pt_BR'] })
  assert.deepEqual(pageFaults(`${site}/en/privacy/`, parseHead(good), good), [])
  const bare = page({ title: 'Privacy policy | Caïssio', alternates, ogLocales: ['fr', 'en_US'] })
  assert.deepEqual(pageFaults(`${site}/privacy/`, parseHead(bare), bare), ['og:locale is "fr", expected language_TERRITORY such as fr_FR'])
  const bareAlternate = page({ title: 'Privacy policy | Caïssio', alternates, ogLocales: ['en_US', 'de'] })
  assert.deepEqual(pageFaults(`${site}/en/privacy/`, parseHead(bareAlternate), bareAlternate), ['og:locale:alternate is "de", expected language_TERRITORY such as fr_FR'])
  const missing = page({ title: 'Privacy policy | Caïssio', alternates, ogLocales: [] })
  assert.deepEqual(pageFaults(`${site}/en/privacy/`, parseHead(missing), missing), ['og:locale is missing'])
})

test('wants a favicon.ico with an ICO header', () => {
  assert.deepEqual(faviconFaults(Buffer.from([0, 0, 1, 0, 3, 0])), [])
  assert.deepEqual(faviconFaults(null), ['favicon.ico is missing'])
  assert.deepEqual(faviconFaults(Buffer.from([0x89, 0x50, 0x4E, 0x47])), ['favicon.ico has no ICO header'])
})

const tools = [
  { tool: 'quiz', locale: 'en', path: '/en/tools/which-chess-opening-to-play/' },
  { tool: 'elo', locale: 'en', path: '/en/tools/elo-calculator/' },
  { tool: 'elo', locale: 'es', path: '/es/herramientas/calculadora-elo/' },
]
const shell = main => `<html><body><header><a href="/en/tools/elo-calculator/">Elo</a></header><main id="main">${main}</main><footer><a href="/es/herramientas/calculadora-elo/">Elo</a></footer></body></html>`

test('finds no orphan when an article or opening page links each tool inside main', () => {
  const pages = [
    { path: '/en/openings/caro-kann-defense/', html: shell('<a href="/en/tools/which-chess-opening-to-play/">Quiz</a>') },
    { path: '/en/blog/how-to-improve-at-chess/', html: shell('<a class="x" href="https://caissio.app/en/tools/elo-calculator/#top">calculator</a>') },
    { path: '/es/blog/como-mejorar-en-ajedrez/', html: shell('<a href="/es/herramientas/calculadora-elo/?from=guide">calculadora</a>') },
  ]
  assert.deepEqual(orphanToolFaults(pages, tools), [])
})

test('names each tool and language linked only from the header, footer, tool pages or the tools page', () => {
  const pages = [
    { path: '/en/tools/', html: shell('<a href="/en/tools/which-chess-opening-to-play/">Quiz</a><a href="/en/tools/elo-calculator/">Elo</a>') },
    { path: '/en/tools/which-chess-opening-to-play/', html: shell('<a href="/en/tools/elo-calculator/">Elo</a>') },
    { path: '/en/tools/elo-calculator/', html: shell('<a href="/en/tools/which-chess-opening-to-play/">Quiz</a>') },
    { path: '/en/blog/how-to-improve-at-chess/', html: shell('<p>No tool here.</p>') },
  ]
  assert.deepEqual(orphanToolFaults(pages, tools), [
    'tool "quiz" (en) is linked from no article or opening page',
    'tool "elo" (en) is linked from no article or opening page',
    'tool "elo" (es) is linked from no article or opening page',
  ])
})

const hubs = ['/en/openings/', '/de/eroeffnungen/']

test('finds every opening page linked inside its hub\'s main content', () => {
  const pages = [
    { path: '/en/openings/', html: shell('<a href="/en/openings/caro-kann-defense/">Caro-Kann</a>') },
    { path: '/en/openings/caro-kann-defense/', html: shell('') },
    { path: '/de/eroeffnungen/', html: shell('<a href="https://caissio.app/de/eroeffnungen/caro-kann/">Caro-Kann</a>') },
    { path: '/de/eroeffnungen/caro-kann/', html: shell('') },
  ]
  assert.deepEqual(unlinkedOpeningFaults(pages, hubs), [])
})

test('names each opening page its hub does not list, and a missing hub', () => {
  const pages = [
    { path: '/en/openings/', html: shell('<p>No list.</p>') },
    { path: '/en/openings/caro-kann-defense/', html: shell('<a href="/en/openings/caro-kann-defense/">self</a>') },
    { path: '/de/eroeffnungen/caro-kann/', html: shell('') },
  ]
  assert.deepEqual(unlinkedOpeningFaults(pages, hubs), [
    'opening page /en/openings/caro-kann-defense/ is not listed on its hub /en/openings/',
    'opening page /de/eroeffnungen/caro-kann/ is not listed on its hub /de/eroeffnungen/',
  ])
})

test('refuses links to a page of the site with a query string, wherever they are in the page', () => {
  const html = page({
    title: 'Blog | Caïssio',
    alternates: { 'x-default': '/blog/', 'fr': '/blog/' },
    body: '<main><a href="/blog/fsrs-vs-sm-2/">FSRS</a><a href="https://play.google.com/store/apps/details?id=fr.tristan.caissio">Play</a></main>'
      + '<footer><a href="/feedback/?from=/blog/">Avis</a><a href="https://caissio.app/es/?x=1#top">es</a><a href="#top">Haut</a></footer>',
  })
  assert.deepEqual(pageFaults(`${site}/blog/`, parseHead(html), html), [
    'links to /feedback/?from=/blog/, a page of the site with a query string',
    'links to /es/?x=1, a page of the site with a query string',
  ])
})

test('wants a meta description of 120 to 160 characters', () => {
  const alternates = { 'x-default': '/en/privacy/', 'en': '/en/privacy/' }
  const faults = description => {
    const html = page({ title: 'Privacy policy | Caïssio', alternates, description })
    return pageFaults(`${site}/en/privacy/`, parseHead(html), html)
  }
  assert.deepEqual(faults('é'.repeat(120)), [])
  assert.deepEqual(faults('é'.repeat(160)), [])
  assert.deepEqual(faults('é'.repeat(119)), ['meta description is 119 characters, expected 120 to 160'])
  assert.deepEqual(faults('é'.repeat(161)), ['meta description is 161 characters, expected 120 to 160'])
  assert.deepEqual(faults(null), ['meta description is missing'])
})
