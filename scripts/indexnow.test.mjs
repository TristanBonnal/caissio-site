import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { pageDigest, changedUrls, INDEXNOW_KEY, submission } from './indexnow.mjs'

function page({ title = 'Opening | Caïssio', description = 'A method.', main = '<h1>Opening</h1><p>Pick few lines.</p>', css = '/_nuxt/entry.abc123.css', script = '/_nuxt/app.def456.js', mainClass = 'flex-1' } = {}) {
  return `<!DOCTYPE html><html><head><title>${title}</title><meta name="description" content="${description}">`
    + `<link rel="stylesheet" href="${css}"><script type="module" src="${script}"></script></head>`
    + `<body><header>Menu</header><main id="main" class="${mainClass}"><!--[-->${main}<!--]--><script>window.__x=1</script></main><footer>© 2026</footer></body></html>`
}

test('a style or script change leaves the digest unchanged', () => {
  const before = pageDigest(page())
  assert.equal(pageDigest(page({ css: '/_nuxt/entry.zzz999.css', script: '/_nuxt/app.yyy888.js', mainClass: 'flex-1 pt-4' })), before)
  assert.equal(pageDigest(page({ main: '<h1 class="text-5xl">Opening</h1><!---->\n<p data-v-1a2b>Pick   few lines.</p>' })), before)
})

test('a change of title, description or main text changes the digest', () => {
  const before = pageDigest(page())
  assert.notEqual(pageDigest(page({ title: 'Openings | Caïssio' })), before)
  assert.notEqual(pageDigest(page({ description: 'Another method.' })), before)
  assert.notEqual(pageDigest(page({ main: '<h1>Opening</h1><p>Pick fewer lines.</p>' })), before)
})

test('submits the URLs whose text changed and the new ones, nothing else', () => {
  const previous = { 'https://caissio.app/en/': 'a', 'https://caissio.app/en/legal/': 'b', 'https://caissio.app/en/blog/x/': 'c' }
  assert.deepEqual(changedUrls(previous, { ...previous }), [])
  assert.deepEqual(changedUrls(previous, { ...previous, 'https://caissio.app/en/blog/x/': 'c2' }), ['https://caissio.app/en/blog/x/'])
  assert.deepEqual(changedUrls(previous, { ...previous, 'https://caissio.app/en/about/': 'd' }), ['https://caissio.app/en/about/'])
})

test('submits every URL once when there is no previous digest file', () => {
  const current = { 'https://caissio.app/': 'a', 'https://caissio.app/en/': 'b' }
  assert.deepEqual(changedUrls(null, current), ['https://caissio.app/', 'https://caissio.app/en/'])
})

test('builds the IndexNow request with the key and its file location', () => {
  assert.deepEqual(submission(['https://caissio.app/en/']), {
    host: 'caissio.app',
    key: INDEXNOW_KEY,
    keyLocation: `https://caissio.app/${INDEXNOW_KEY}.txt`,
    urlList: ['https://caissio.app/en/'],
  })
})

test('the key file is served from public/ and holds the key', () => {
  assert.match(INDEXNOW_KEY, /^[0-9a-f]{32}$/)
  const keyFile = new URL(`../public/${INDEXNOW_KEY}.txt`, import.meta.url)
  assert.ok(existsSync(keyFile))
  assert.equal(readFileSync(keyFile, 'utf8').trim(), INDEXNOW_KEY)
})
