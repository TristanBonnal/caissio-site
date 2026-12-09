import { test } from 'node:test'
import assert from 'node:assert/strict'
import { clusterLinkFaults, faviconFaults, hubGuideFaults, hubStartFaults, openingFiguresFaults, orphanToolFaults, parseHead, parseSitemap, pageFaults, siteNameFaults, sitemapFaults, unlinkedOpeningFaults } from './check-seo.mjs'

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

// Opening guide cluster (seo-content-boost D5): the guide linked in a sentence of each listed page.
const guides = { en: '/en/blog/how-to-learn-a-chess-opening/' }
const clusterPages = ({ home = '', hub = '', tools = '', blog = '', opening = '' } = {}) => [
  { path: '/en/', html: shell(home) },
  { path: '/en/openings/', html: shell(hub) },
  { path: '/en/tools/', html: shell(tools) },
  { path: '/en/blog/', html: shell(blog) },
  { path: '/en/openings/caro-kann-defense/', html: shell(opening) },
  { path: '/en/blog/fsrs-vs-sm-2/', html: shell('') },
]
const inSentence = '<p>Then follow <a href="/en/blog/how-to-learn-a-chess-opening/">how to learn a chess opening</a>.</p>'

test('finds the opening guide linked in a sentence of the home page, the hubs and every opening page', () => {
  const absolute = '<p class="x">See <a class="y" href="https://caissio.app/en/blog/how-to-learn-a-chess-opening/#method">the guide</a>.</p>'
  const pages = clusterPages({ home: inSentence, hub: inSentence, tools: absolute, blog: inSentence, opening: inSentence })
  assert.deepEqual(clusterLinkFaults(pages, guides, ['/en/openings/']), [])
})

test('does not count the guide in a navigation list, a card or outside main', () => {
  const nav = '<nav><ul><li><a href="/en/blog/how-to-learn-a-chess-opening/">Guide</a></li></ul></nav>'
  const card = '<ul><li><a href="/en/blog/how-to-learn-a-chess-opening/"><h2>How to learn</h2><p>Pick few lines.</p></a></li></ul>'
  const pages = clusterPages({ home: inSentence, hub: inSentence, tools: inSentence, blog: card, opening: `<p>No link.</p>${nav}` })
  pages[0].html = pages[0].html.replace(inSentence, '').replace('</footer>', `${inSentence}</footer>`)
  assert.deepEqual(clusterLinkFaults(pages, guides, ['/en/openings/']), [
    '/en/: does not link the opening guide /en/blog/how-to-learn-a-chess-opening/ in its text',
    '/en/blog/: does not link the opening guide /en/blog/how-to-learn-a-chess-opening/ in its text',
    '/en/openings/caro-kann-defense/: does not link the opening guide /en/blog/how-to-learn-a-chess-opening/ in its text',
  ])
})

test('names a missing page of the cluster', () => {
  const pages = clusterPages({ home: inSentence, hub: inSentence, tools: inSentence, blog: inSentence, opening: inSentence })
    .filter(entry => entry.path !== '/en/tools/')
  assert.deepEqual(clusterLinkFaults(pages, guides, ['/en/openings/']), ['/en/tools/: not built, it should link the opening guide /en/blog/how-to-learn-a-chess-opening/'])
})

test('wants a where-to-start section with at least two links on the tools page and the blog listing', () => {
  const section = links => `<section data-hub-start><h2>Where to start</h2><p>${links}</p></section>`
  const two = '<a href="/en/blog/how-to-learn-a-chess-opening/">guide</a> and <a href="/en/openings/">openings</a>'
  const pages = [
    { path: '/en/tools/', html: shell(`<ul></ul>${section(two)}`) },
    { path: '/en/blog/', html: shell(section('<a href="#where-to-start">#</a><a href="/en/openings/">openings</a>')) },
    { path: '/es/herramientas/', html: shell('<ul></ul>') },
  ]
  assert.deepEqual(hubStartFaults(pages, ['/en/tools/', '/en/blog/', '/es/herramientas/', '/es/blog/']), [
    '/en/blog/: where-to-start section has 1 link, at least 2 expected',
    '/es/herramientas/: no where-to-start section',
    '/es/blog/: not built, it should have a where-to-start section',
  ])
})

const ldGraph = nodes => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes })}</script>`

test('wants a WebSite with the alternate name Caissio in the JSON-LD', () => {
  const site = { '@id': 'https://caissio.app/#website', '@type': 'WebSite', 'name': 'Caïssio', 'alternateName': 'Caissio' }
  assert.deepEqual(siteNameFaults(`<head>${ldGraph([{ '@type': 'WebPage' }, site])}</head>`), [])
  assert.deepEqual(siteNameFaults(`<head>${ldGraph([{ ...site, alternateName: ['Caissio', 'Caïssio app'] }])}</head>`), [])
  assert.deepEqual(siteNameFaults(`<head>${ldGraph([{ ...site, alternateName: undefined }])}</head>`), ['WebSite has no alternateName "Caissio"'])
  assert.deepEqual(siteNameFaults(`<head>${ldGraph([{ '@type': 'WebPage' }])}</head>`), ['WebSite has no alternateName "Caissio"'])
  assert.deepEqual(siteNameFaults('<head></head>'), ['WebSite has no alternateName "Caissio"'])
})

const hubOpenings = ['caro-kann-defense', 'french-defense', 'italian-game', 'london-system', 'ruy-lopez', 'queens-gambit', 'queens-gambit-declined', 'slav-defense', 'english-opening', 'sicilian-najdorf', 'open-games-1-e4-e5', '1-e4-alapin-and-advance']
  .map(slug => `/en/openings/${slug}/`)

function hubPages({ guideLinks = hubOpenings, questions = 3, guide = true }) {
  const links = guideLinks.map(path => `<a href="${path}">x</a>`).join(', ')
  const guideSection = guide ? `<section data-hub-guide><h2><a href="#types">Types</a></h2><p>${links}</p></section>` : ''
  const questionSection = `<section data-hub-questions><h2>Common questions</h2>${'<h3>Q?</h3><p>A.</p>'.repeat(questions)}</section>`
  const list = hubOpenings.map(path => `<a href="${path}">card</a>`).join('')
  return [
    { path: '/en/openings/', html: shell(`<ul>${list}</ul>${guideSection}${questionSection}`) },
    ...hubOpenings.map(path => ({ path, html: shell('<p>Opening.</p>') })),
  ]
}

test('accepts a hub whose guide links its 12 openings and that shows 3 to 5 questions', () => {
  assert.deepEqual(hubGuideFaults(hubPages({}), ['/en/openings/']), [])
  assert.deepEqual(hubGuideFaults(hubPages({ questions: 5 }), ['/en/openings/']), [])
})

test('names the hub, its language and the opening its guide does not link', () => {
  assert.deepEqual(hubGuideFaults(hubPages({ guideLinks: hubOpenings.slice(1) }), ['/en/openings/']), [
    '/en/openings/ (en): hub guide does not link /en/openings/caro-kann-defense/',
  ])
})

test('names a hub without a guide or with too few or too many questions', () => {
  assert.deepEqual(hubGuideFaults(hubPages({ guide: false }), ['/en/openings/']), ['/en/openings/ (en): no hub guide'])
  assert.deepEqual(hubGuideFaults(hubPages({ questions: 2 }), ['/en/openings/']), ['/en/openings/ (en): 2 hub questions, 3 to 5 expected'])
  assert.deepEqual(hubGuideFaults(hubPages({ questions: 6 }), ['/en/openings/']), ['/en/openings/ (en): 6 hub questions, 3 to 5 expected'])
  assert.deepEqual(hubGuideFaults([], ['/ouvertures/']), ['/ouvertures/ (fr): not built, it should have a hub guide'])
})

const studyPaths = { en: '/en/blog/when-do-chess-players-leave-opening-theory/' }
function openingPage({ rows = 8, csv = true, study = true, svg = true, figures = true, afterQuestions = false } = {}) {
  const links = [
    study ? `<a href="${studyPaths.en}#methods">How</a>` : '',
    csv ? '<a href="/data/opening-depth/2026-11/repertoires.csv" download>CSV</a>' : '',
  ].join(' · ')
  const section = figures
    ? `<section data-opening-figures aria-labelledby="figures-title"><h2 id="figures-title">Caro-Kann on lichess</h2>${svg ? '<svg role="img"></svg>' : ''}<table><tbody>${'<tr><th>b</th><td>1</td></tr>'.repeat(rows)}</tbody></table><p>${links}</p></section>`
    : ''
  const chapters = '<section class="opening-chapter"><h2>Basics</h2></section><section class="opening-chapter"><h2>Advance</h2></section>'
  const questions = '<section><h2 id="questions-title">Common questions</h2></section>'
  return { path: '/en/openings/caro-kann-defense/', html: shell(afterQuestions ? chapters + questions + section : chapters + section + questions) }
}
const hub = { path: '/en/openings/', html: shell('<p>Hub.</p>') }
const figuresFaults = options => openingFiguresFaults([hub, openingPage(options)], ['/en/openings/'], studyPaths)

test('accepts an opening page whose figures section is complete and between chapters and questions', () => {
  assert.deepEqual(figuresFaults(), [])
})

test('names the opening page and its language for each missing part of its figures', () => {
  const page = '/en/openings/caro-kann-defense/ (en)'
  assert.deepEqual(figuresFaults({ figures: false }), [`${page}: no figures section`])
  assert.deepEqual(figuresFaults({ rows: 7 }), [`${page}: 7 band rows in the figures table, 8 expected`])
  assert.deepEqual(figuresFaults({ svg: false }), [`${page}: no chart in the figures section`])
  assert.deepEqual(figuresFaults({ csv: false }), [`${page}: figures section does not link repertoires.csv`])
  assert.deepEqual(figuresFaults({ study: false }), [`${page}: figures section does not link the study ${studyPaths.en}`])
  assert.deepEqual(figuresFaults({ afterQuestions: true }), [`${page}: figures section is not between the last chapter and the questions`])
})
