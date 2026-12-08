// Checks the seo spec's "JavaScript budget" requirement on the built output, and the free-tools
// spec's "Tools JavaScript budget": the JavaScript a home page or a tool page makes the browser
// download without any interaction (entry module, module preloads and script prefetches) must
// stay under the budget, gzipped.
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'

const publicDirectory = fileURLToPath(new URL('../.output/public/', import.meta.url))
const homePages = ['index.html', 'en/index.html', 'es/index.html', 'pt-br/index.html', 'de/index.html']
const toolPages = [
  'outils', 'outils/quelle-ouverture-jouer', 'outils/nom-d-une-ouverture', 'outils/plan-d-entrainement', 'outils/calcul-elo',
  'en/tools', 'en/tools/which-chess-opening-to-play', 'en/tools/opening-name-finder', 'en/tools/chess-training-plan', 'en/tools/elo-calculator',
  'es/herramientas', 'es/herramientas/que-apertura-jugar', 'es/herramientas/nombre-de-una-apertura', 'es/herramientas/plan-de-entrenamiento', 'es/herramientas/calculadora-elo',
  'pt-br/ferramentas', 'pt-br/ferramentas/qual-abertura-jogar', 'pt-br/ferramentas/nome-da-abertura', 'pt-br/ferramentas/plano-de-treino', 'pt-br/ferramentas/calculadora-elo',
  'de/tools', 'de/tools/welche-eroeffnung-spielen', 'de/tools/eroeffnung-finden', 'de/tools/trainingsplan', 'de/tools/elo-rechner',
].map(path => `${path}/index.html`)
const homeBudgetBytes = 185 * 1024
const toolBudgetBytes = 180 * 1024

function scriptUrls(html) {
  const urls = new Set()
  for (const tag of html.match(/<link\b[^>]*>/g) ?? []) {
    const rel = /\brel="([^"]+)"/.exec(tag)?.[1]
    const as = /\bas="([^"]+)"/.exec(tag)?.[1]
    const href = /\bhref="([^"]+)"/.exec(tag)?.[1]
    if (href && (rel === 'modulepreload' || (rel === 'prefetch' && as === 'script'))) urls.add(href)
  }
  for (const tag of html.match(/<script\b[^>]*\bsrc="[^"]+"[^>]*>/g) ?? []) {
    urls.add(/\bsrc="([^"]+)"/.exec(tag)[1])
  }
  return [...urls].filter(url => url.startsWith('/'))
}

let failed = false
const budgets = [...homePages.map(page => [page, homeBudgetBytes]), ...toolPages.map(page => [page, toolBudgetBytes])]

for (const [page, budgetBytes] of budgets) {
  const html = await readFile(publicDirectory + page, 'utf8')
  let total = 0
  for (const url of scriptUrls(html)) {
    total += gzipSync(await readFile(publicDirectory + url.slice(1).split('?')[0])).length
  }
  const kilobytes = (total / 1024).toFixed(1)
  if (total > budgetBytes) {
    failed = true
    console.error(`/${page}: ${kilobytes} KB of JavaScript gzipped, over the ${budgetBytes / 1024} KB budget`)
  }
  else {
    console.log(`/${page}: ${kilobytes} KB of JavaScript gzipped`)
  }
}

if (failed) process.exit(1)
