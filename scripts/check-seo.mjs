// Checks the seo spec on the built output (.output/public), page by page from the sitemaps:
// titles, the home title's search phrase, x-default in the page and in the sitemap, the
// key points box of articles (seo-foundations), the Open Graph locales and the ICO favicon
// (seo-audit-fixes), that no tool is an orphan (improve-tool-linking), that each openings
// hub lists every opening page of its language, and the opening guide cluster and the hubs'
// where-to-start sections (seo-content-boost).
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { toolKeys, toolPath } from '../app/utils/tools.ts'
import { xDefaultHref } from '../app/utils/x-default.ts'

export const TITLE_MAX = 60
const DESCRIPTION_MIN = 120
const DESCRIPTION_MAX = 160
const BRAND = 'Caïssio'
const SITE = 'https://caissio.app'
const HOME_PHRASE_WITHIN = 40
const homePhrases = { 'fr': 'ouvertures d\'échecs', 'en': 'Chess Opening', 'es': 'aperturas de ajedrez', 'pt-br': 'aberturas de xadrez', 'de': 'Schacheröffnungen' }
const localePrefixes = ['en', 'es', 'pt-br', 'de']
const OG_LOCALE_FORM = /^[a-z]{2}_[A-Z]{2}$/
const ogLocaleProperties = ['og:locale', 'og:locale:alternate']
const ICO_HEADER = [0, 0, 1, 0]
// The openings hub of each language, as app/pages/openings/index.vue declares its paths.
const openingHubs = ['/ouvertures/', '/en/openings/', '/es/aperturas/', '/pt-br/aberturas/', '/de/eroeffnungen/']
// The tools page of each language, as app/pages/tools/index.vue declares its paths.
const toolsPages = { 'fr': '/outils/', 'en': '/en/tools/', 'es': '/es/herramientas/', 'pt-br': '/pt-br/ferramentas/', 'de': '/de/tools/' }
// The guide on learning an opening (translationKey guide-opening) in each language.
const openingGuides = {
  'fr': '/blog/apprendre-une-ouverture-aux-echecs/',
  'en': '/en/blog/how-to-learn-a-chess-opening/',
  'es': '/es/blog/como-aprender-una-apertura-de-ajedrez/',
  'pt-br': '/pt-br/blog/como-aprender-uma-abertura-de-xadrez/',
  'de': '/de/blog/schacheroeffnung-lernen/',
}

function decodeEntities(text) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: '\'', nbsp: ' ' }
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code[0] === '#') return String.fromCodePoint(code[1].toLowerCase() === 'x' ? Number.parseInt(code.slice(2), 16) : Number(code.slice(1)))
    return named[code.toLowerCase()] ?? entity
  })
}

function attribute(tag, name) {
  const value = new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1]
  return value === undefined ? undefined : decodeEntities(value)
}

function alternateLinks(tags) {
  return tags
    .filter(tag => attribute(tag, 'rel') === 'alternate' && attribute(tag, 'hreflang'))
    .map(tag => ({ hreflang: attribute(tag, 'hreflang'), href: attribute(tag, 'href') }))
}

function ogLocaleMetas(tags) {
  return tags
    .map(tag => ({ property: attribute(tag, 'property'), content: attribute(tag, 'content') }))
    .filter(meta => ogLocaleProperties.includes(meta.property))
}

export function parseHead(html) {
  const head = html.split(/<\/head>/i)[0]
  const title = decodeEntities(/<title[^>]*>([^<]*)<\/title>/i.exec(head)?.[1] ?? '').trim()
  const descriptionTag = (head.match(/<meta\b[^>]*>/gi) ?? []).find(tag => attribute(tag, 'name') === 'description')
  return {
    title,
    description: descriptionTag ? attribute(descriptionTag, 'content') : undefined,
    alternates: alternateLinks(head.match(/<link\b[^>]*>/gi) ?? []),
    ogLocales: ogLocaleMetas(head.match(/<meta\b[^>]*>/gi) ?? []),
  }
}

export function parseSitemap(xml) {
  return (xml.match(/<url>[\s\S]*?<\/url>/g) ?? []).map(block => ({
    loc: decodeEntities(/<loc>([^<]*)<\/loc>/.exec(block)[1].trim()),
    alternates: alternateLinks(block.match(/<xhtml:link\b[^>]*>/g) ?? []),
  }))
}

function pathLocale(path) {
  return localePrefixes.find(prefix => path === `/${prefix}/` || path.startsWith(`/${prefix}/`)) ?? 'fr'
}

function pathBelowPrefix(path) {
  const locale = pathLocale(path)
  return locale === 'fr' ? path : path.slice(locale.length + 1)
}

function normalizeApostrophes(text) {
  return text.replace(/[’ʼ]/g, '\'')
}

export function pageFaults(url, head, html) {
  const faults = []
  const path = new URL(url).pathname
  const length = [...head.title].length
  if (length > TITLE_MAX) faults.push(`title is ${length} characters, at most ${TITLE_MAX}`)
  if (!head.title.endsWith(BRAND)) faults.push(`title does not end with "${BRAND}"`)
  if (head.description === undefined) faults.push('meta description is missing')
  else {
    const described = [...head.description].length
    if (described < DESCRIPTION_MIN || described > DESCRIPTION_MAX) faults.push(`meta description is ${described} characters, expected ${DESCRIPTION_MIN} to ${DESCRIPTION_MAX}`)
  }

  const below = pathBelowPrefix(path)
  if (below === '/') {
    const phrase = homePhrases[pathLocale(path)]
    // Search engines ignore case, and the phrase may open the title.
    const index = normalizeApostrophes(head.title).toLowerCase().indexOf(phrase.toLowerCase())
    if (index < 0 || index + phrase.length > HOME_PHRASE_WITHIN) {
      faults.push(`home title lacks "${phrase}" within its first ${HOME_PHRASE_WITHIN} characters`)
    }
  }

  const expected = xDefaultHref(head.alternates)
  const declared = head.alternates.find(link => link.hreflang === 'x-default')?.href
  if (expected && declared !== expected) faults.push(`x-default is ${declared ?? 'missing'}, expected ${expected}`)

  if (!head.ogLocales.some(meta => meta.property === 'og:locale')) faults.push('og:locale is missing')
  for (const meta of head.ogLocales) {
    if (!OG_LOCALE_FORM.test(meta.content ?? '')) faults.push(`${meta.property} is "${meta.content}", expected language_TERRITORY such as fr_FR`)
  }

  if (/^\/blog\/[^/]+\/$/.test(below)) {
    const box = /<section\b[^>]*\bdata-key-points\b[^>]*>([\s\S]*?)<\/section>/.exec(html)?.[1] ?? ''
    if (!/<h2\b/.test(box) || !/<li\b/.test(box)) faults.push('article has no key points box')
  }

  // One URL per page for crawlers (seo-crawl-fixes): no link to a page of the site with a query.
  const body = html.split(/<\/head>/i).at(-1)
  for (const [, href] of body.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi)) {
    const target = new URL(decodeEntities(href), SITE)
    if (target.origin === SITE && target.search) faults.push(`links to ${target.pathname}${target.search}, a page of the site with a query string`)
  }
  return faults
}

export function faviconFaults(ico) {
  if (ico === null) return ['favicon.ico is missing']
  return ICO_HEADER.every((byte, index) => ico[index] === byte) ? [] : ['favicon.ico has no ICO header']
}

export function sitemapFaults(entry, head) {
  const inSitemap = entry.alternates.find(link => link.hreflang === 'x-default')?.href
  const inPage = head.alternates.find(link => link.hreflang === 'x-default')?.href
  return inSitemap === inPage ? [] : [`sitemap x-default is ${inSitemap ?? 'missing'}, the page declares ${inPage ?? 'none'}`]
}

function mainLinkPaths(html) {
  const main = /<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1] ?? ''
  return new Set([...main.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi)].map(match => new URL(decodeEntities(match[1]), 'https://caissio.app').pathname))
}

/**
 * The tools (improve-tool-linking D6) that no page links inside its main content, tool pages
 * and the tools page (a tool path's parent) aside: header and footer links do not count.
 * @param {{ path: string, html: string }[]} pages
 * @param {{ tool: string, locale: string, path: string }[]} tools
 */
export function orphanToolFaults(pages, tools) {
  const excluded = new Set(tools.flatMap(entry => [entry.path, entry.path.replace(/[^/]+\/$/, '')]))
  const linked = new Set(pages.filter(page => !excluded.has(page.path)).flatMap(page => [...mainLinkPaths(page.html)]))
  return tools
    .filter(entry => !linked.has(entry.path))
    .map(entry => `tool "${entry.tool}" (${entry.locale}) is linked from no article or opening page`)
}

/**
 * The opening pages (one path segment below a hub) that their hub does not link inside its main
 * content: a hub that lists nothing leaves its language's opening pages with no way in.
 * @param {{ path: string, html: string }[]} pages
 * @param {string[]} hubs
 */
export function unlinkedOpeningFaults(pages, hubs) {
  const byPath = new Map(pages.map(page => [page.path, page]))
  return hubs.flatMap((hub) => {
    const hubPage = byPath.get(hub)
    const listed = hubPage ? mainLinkPaths(hubPage.html) : new Set()
    return pages
      .filter(page => page.path.startsWith(hub) && /^[^/]+\/$/.test(page.path.slice(hub.length)))
      .filter(page => !listed.has(page.path))
      .map(page => `opening page ${page.path} is not listed on its hub ${hub}`)
  })
}

function localeHome(locale) {
  return locale === 'fr' ? '/' : `/${locale}/`
}

/** The site paths a page links from the sentences of its main content: links inside a `<p>`, navigation lists left out. */
function sentenceLinkPaths(html) {
  const main = (/<main\b[^>]*>([\s\S]*?)<\/main>/i.exec(html)?.[1] ?? '').replace(/<nav\b[\s\S]*?<\/nav>/gi, '')
  const paragraphs = [...main.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(match => match[1]).join(' ')
  return new Set([...paragraphs.matchAll(/<a\b[^>]*\shref="([^"]*)"/gi)].map(match => new URL(decodeEntities(match[1]), SITE).pathname))
}

/**
 * The pages of the opening guide cluster (seo-content-boost D5) that do not link their language's
 * guide in a sentence of their main content: home page, openings hub, tools page, blog listing and
 * every opening page.
 * @param {{ path: string, html: string }[]} pages
 * @param {Record<string, string>} guides the guide's path by locale
 * @param {string[]} hubs the openings hubs
 */
export function clusterLinkFaults(pages, guides, hubs) {
  const byPath = new Map(pages.map(page => [page.path, page]))
  return Object.entries(guides).flatMap(([locale, guide]) => {
    const hub = hubs.find(candidate => pathLocale(candidate) === locale)
    const openingPages = hub ? pages.map(page => page.path).filter(path => path.startsWith(hub) && /^[^/]+\/$/.test(path.slice(hub.length))) : []
    const expected = [localeHome(locale), ...(hub ? [hub] : []), toolsPages[locale], `${localeHome(locale)}blog/`, ...openingPages]
    return expected.flatMap((path) => {
      const page = byPath.get(path)
      if (!page) return [`${path}: not built, it should link the opening guide ${guide}`]
      return sentenceLinkPaths(page.html).has(guide) ? [] : [`${path}: does not link the opening guide ${guide} in its text`]
    })
  })
}

/**
 * The tools pages and blog listings without a where-to-start section of at least two links.
 * @param {{ path: string, html: string }[]} pages
 * @param {string[]} paths
 */
export function hubStartFaults(pages, paths) {
  const byPath = new Map(pages.map(page => [page.path, page]))
  return paths.flatMap((path) => {
    const page = byPath.get(path)
    if (!page) return [`${path}: not built, it should have a where-to-start section`]
    const section = /<section\b[^>]*\bdata-hub-start\b[^>]*>([\s\S]*?)<\/section>/i.exec(page.html)?.[1]
    if (section === undefined) return [`${path}: no where-to-start section`]
    // Links to pages: the heading's own anchor (#…) does not point anywhere.
    const links = [...section.matchAll(/<a\b[^>]*\shref="([^"#][^"]*)"/gi)].length
    return links >= 2 ? [] : [`${path}: where-to-start section has ${links} link${links === 1 ? '' : 's'}, at least 2 expected`]
  })
}

const SITE_ALTERNATE_NAME = 'Caissio'

/** A page whose JSON-LD has no `WebSite` with the alternate name Caissio (seo-quick-wins D5). */
export function siteNameFaults(html) {
  const nodes = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].flatMap((match) => {
    try {
      const data = JSON.parse(match[1])
      return [data, ...(data['@graph'] ?? [])]
    }
    catch {
      return []
    }
  })
  const named = nodes.some(node => [node['@type']].flat().includes('WebSite') && [node.alternateName].flat().includes(SITE_ALTERNATE_NAME))
  return named ? [] : [`WebSite has no alternateName "${SITE_ALTERNATE_NAME}"`]
}

const HUB_QUESTIONS_MIN = 3
const HUB_QUESTIONS_MAX = 5

function sectionHtml(html, marker) {
  return new RegExp(`<section\\b[^>]*\\b${marker}\\b[^>]*>([\\s\\S]*?)<\\/section>`, 'i').exec(html)?.[1]
}

/**
 * The openings hubs (seo-quick-wins D5) whose guide is missing or does not link each opening page
 * of the hub, or whose questions are fewer than 3 or more than 5.
 * @param {{ path: string, html: string }[]} pages
 * @param {string[]} hubs
 */
export function hubGuideFaults(pages, hubs) {
  const byPath = new Map(pages.map(page => [page.path, page]))
  return hubs.flatMap((hub) => {
    const name = `${hub} (${pathLocale(hub)})`
    const page = byPath.get(hub)
    if (!page) return [`${name}: not built, it should have a hub guide`]
    const faults = []
    const guide = sectionHtml(page.html, 'data-hub-guide')
    if (guide === undefined) {
      faults.push(`${name}: no hub guide`)
    }
    else {
      const linked = new Set([...guide.matchAll(/<a\b[^>]*\shref="([^"#][^"]*)"/gi)].map(match => new URL(decodeEntities(match[1]), SITE).pathname))
      const openingPages = pages.map(entry => entry.path).filter(path => path.startsWith(hub) && /^[^/]+\/$/.test(path.slice(hub.length)))
      faults.push(...openingPages.filter(path => !linked.has(path)).map(path => `${name}: hub guide does not link ${path}`))
    }
    const questions = [...(sectionHtml(page.html, 'data-hub-questions') ?? '').matchAll(/<h3\b/gi)].length
    if (questions < HUB_QUESTIONS_MIN || questions > HUB_QUESTIONS_MAX) {
      faults.push(`${name}: ${questions} hub questions, ${HUB_QUESTIONS_MIN} to ${HUB_QUESTIONS_MAX} expected`)
    }
    return faults
  })
}

/**
 * The opening pages (opening-study-data D6) whose figures section is missing, lacks its chart, its 8
 * band rows, its link to repertoires.csv or to the study of its language, or is not placed
 * between the last chapter and the common questions.
 * @param {{ path: string, html: string }[]} pages
 * @param {string[]} hubs
 * @param {Record<string, string>} studyPaths the study article's path by language
 */
export function openingFiguresFaults(pages, hubs, studyPaths) {
  return hubs.flatMap((hub) => {
    const locale = pathLocale(hub)
    return pages.filter(page => page.path.startsWith(hub) && /^[^/]+\/$/.test(page.path.slice(hub.length))).flatMap((page) => {
      const name = `${page.path} (${locale})`
      const figures = sectionHtml(page.html, 'data-opening-figures')
      if (figures === undefined) return [`${name}: no figures section`]
      const faults = []
      if (!/<svg\b/i.test(figures)) faults.push(`${name}: no chart in the figures section`)
      const rows = [...(/<tbody\b[^>]*>([\s\S]*?)<\/tbody>/i.exec(figures)?.[1] ?? '').matchAll(/<tr\b/gi)].length
      if (rows !== 8) faults.push(`${name}: ${rows} band rows in the figures table, 8 expected`)
      const links = [...figures.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)].map(match => new URL(decodeEntities(match[1]), SITE).pathname)
      if (!links.some(path => path.endsWith('/repertoires.csv'))) faults.push(`${name}: figures section does not link repertoires.csv`)
      if (!links.includes(studyPaths[locale])) faults.push(`${name}: figures section does not link the study ${studyPaths[locale]}`)
      const at = page.html.search(/<section\b[^>]*\bdata-opening-figures\b/i)
      const lastChapter = [...page.html.matchAll(/<section\b[^>]*\bclass="[^"]*\bopening-chapter\b/gi)].at(-1)?.index ?? -1
      const questions = page.html.search(/\bid="questions-title"/i)
      if (at < lastChapter || (questions >= 0 && at > questions)) faults.push(`${name}: figures section is not between the last chapter and the questions`)
      return faults
    })
  })
}

async function main() {
  const publicDirectory = fileURLToPath(new URL('../.output/public/', import.meta.url))
  const index = await readFile(`${publicDirectory}sitemap_index.xml`, 'utf8')
  const sitemapPaths = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1].trim()).pathname)
  const entries = (await Promise.all(sitemapPaths.map(async path => parseSitemap(await readFile(publicDirectory + path.slice(1), 'utf8'))))).flat()

  const errors = [...faviconFaults(await readFile(`${publicDirectory}favicon.ico`).catch(() => null))]
  const pages = []
  const titles = new Map()
  for (const entry of entries) {
    const path = new URL(entry.loc).pathname
    const html = await readFile(`${publicDirectory}${path.slice(1)}index.html`, 'utf8').catch(() => null)
    if (html === null) {
      errors.push(`${path}: in the sitemap but not built`)
      continue
    }
    pages.push({ path, html })
    const head = parseHead(html)
    if (titles.has(head.title)) errors.push(`${path}: same title as ${titles.get(head.title)}`)
    titles.set(head.title, path)
    errors.push(...[...pageFaults(entry.loc, head, html), ...sitemapFaults(entry, head), ...siteNameFaults(html)].map(fault => `${path}: ${fault}`))
  }
  const tools = ['fr', ...localePrefixes].flatMap(locale => toolKeys.map(tool => ({ tool, locale, path: toolPath(tool, locale) })))
  errors.push(...orphanToolFaults(pages, tools))
  errors.push(...unlinkedOpeningFaults(pages, openingHubs))
  errors.push(...clusterLinkFaults(pages, openingGuides, openingHubs))
  errors.push(...hubGuideFaults(pages, openingHubs))
  // The study article of each language is the blog page described as a Dataset.
  const studyPaths = Object.fromEntries(pages.filter(page => page.path.includes('/blog/') && /"@type":"Dataset"/.test(page.html)).map(page => [pathLocale(page.path), page.path]))
  errors.push(...openingFiguresFaults(pages, openingHubs, studyPaths))
  errors.push(...hubStartFaults(pages, Object.entries(toolsPages).flatMap(([locale, path]) => [path, `${localeHome(locale)}blog/`])))

  if (errors.length) {
    console.error(`SEO check failed (${errors.length}):\n${errors.map(error => `  - ${error}`).join('\n')}`)
    process.exit(1)
  }
  console.log(`SEO check passed: ${entries.length} pages.`)
}

if (import.meta.main) await main()
