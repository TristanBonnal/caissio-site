// Checks the seo spec's "Performance budgets" JavaScript limit on the built output:
// the JavaScript a home page makes the browser download without any interaction
// (entry module, module preloads and script prefetches) must stay under the budget, gzipped.
import { readFile } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { fileURLToPath } from 'node:url'

const publicDirectory = fileURLToPath(new URL('../.output/public/', import.meta.url))
const homePages = ['index.html', 'en/index.html', 'es/index.html', 'pt-br/index.html']
const budgetBytes = 180 * 1024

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
for (const page of homePages) {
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
