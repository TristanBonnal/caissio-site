import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const script = fileURLToPath(new URL('./build-csp.mjs', import.meta.url))
// The exact pattern deploy/bin/caissio-activate accepts.
const acceptedLine = /^Header always set Content-Security-Policy "[A-Za-z0-9 ':;/+=.-]+"$/

const sha256 = text => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`

function build(pages) {
  const root = mkdtempSync(join(tmpdir(), 'build-csp-'))
  const publicDirectory = join(root, 'public')
  for (const [path, html] of Object.entries(pages)) {
    mkdirSync(join(publicDirectory, path, '..'), { recursive: true })
    writeFileSync(join(publicDirectory, path), html)
  }
  const outFile = join(root, 'apache-csp.conf')
  const result = spawnSync(process.execPath, [script, publicDirectory, outFile], { encoding: 'utf8' })
  assert.equal(result.status, 0, result.stderr)
  return readFileSync(outFile, 'utf8')
}

const nuxtConfig = 'window.__NUXT__={};window.__NUXT__.config={public:{}}'
const importMap = '{"imports":{"#entry":"/_nuxt/abc.js"}}'

test('writes one line Apache accepts, with the policy of design D5', () => {
  const conf = build({ 'index.html': `<html><head><script>${nuxtConfig}</script></head></html>` })
  assert.ok(conf.endsWith('\n'))
  const lines = conf.trimEnd().split('\n')
  assert.equal(lines.length, 1)
  assert.match(lines[0], acceptedLine)
  for (const directive of ["default-src 'self'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data:", "font-src 'self'", "connect-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", 'upgrade-insecure-requests']) {
    assert.ok(lines[0].includes(directive), directive)
  }
})

test('hashes classic scripts and import maps exactly as written', () => {
  const conf = build({
    'index.html': `<script type="importmap">${importMap}</script><script>${nuxtConfig}</script>`,
  })
  assert.ok(conf.includes(`script-src 'self' ${[sha256(importMap), sha256(nuxtConfig)].sort().join(' ')};`))
})

test('skips data scripts and external scripts', () => {
  const conf = build({
    'index.html': '<script type="application/json" id="__NUXT_DATA__">[1]</script><script type="application/ld+json">{"@context":"x"}</script><script type="module" src="/_nuxt/a.js" crossorigin></script>',
  })
  assert.ok(conf.includes("script-src 'self';"))
  assert.doesNotMatch(conf, /sha256/)
})

test('collects scripts from every page once, in a stable order', () => {
  const conf = build({
    'index.html': `<script>${nuxtConfig}</script>`,
    'en/index.html': `<script>${nuxtConfig}</script>`,
    'en/blog/post/index.html': '<script>console.log(1)</script>',
  })
  const hashes = conf.match(/'sha256-[^']+'/g)
  assert.deepEqual(hashes, [sha256(nuxtConfig), sha256('console.log(1)')].sort())
})

test('allows inline event handlers by hash, decoded as the browser reads them', () => {
  const conf = build({
    'index.html': `<img src="/a.png" onerror="this.setAttribute(&#39;data-error&#39;, 1)"><img src="/b.png" onerror="this.setAttribute(&#39;data-error&#39;, 1)">`,
  })
  const handler = "this.setAttribute('data-error', 1)"
  assert.ok(conf.includes(`script-src 'self' 'unsafe-hashes' ${sha256(handler)};`), conf)
  assert.match(conf.trimEnd(), acceptedLine)
})

test('ignores handler-like text outside tags', () => {
  const conf = build({ 'index.html': '<p>Use onerror="alert(1)" with care</p><pre>&lt;img onerror="x"&gt;</pre>' })
  assert.doesNotMatch(conf, /unsafe-hashes|sha256/)
})
