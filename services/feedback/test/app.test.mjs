import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createServer } from 'node:http'
import { createHandler } from '../src/app.mjs'
import { createRateLimiter } from '../src/rate-limit.mjs'
import { issueToken } from '../src/token.mjs'

const secret = 'a-test-secret-of-enough-length-0123456789'
const now = Date.UTC(2026, 11, 4, 12, 0, 0)
const message = { locale: 'en', kind: 'idea', message: 'Add a dark board theme, please.', email: 'me@example.org', page: '/en/blog/' }

async function start(overrides = {}) {
  const stored = []
  const delivered = []
  const logs = []
  const handler = createHandler({
    store: { add: (row) => { stored.push(row); return stored.length } },
    deliver: async (id) => { delivered.push(id) },
    secret,
    limiter: createRateLimiter({ limit: 5, windowMs: 3_600_000 }),
    now: () => now,
    log: line => logs.push(line),
    ...overrides,
  })
  const server = createServer(handler).listen(0, '127.0.0.1')
  await once(server, 'listening')
  const base = `http://127.0.0.1:${server.address().port}`
  return { base, stored, delivered, logs, close: () => server.close() }
}

function postJson(base, body, headers = {}) {
  return fetch(`${base}/api/feedback`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.7', ...headers },
    body: JSON.stringify(body),
  })
}

function postForm(base, body, headers = {}) {
  return fetch(`${base}/api/feedback`, {
    method: 'POST',
    redirect: 'manual',
    headers: { 'content-type': 'application/x-www-form-urlencoded', 'x-forwarded-for': '203.0.113.7', ...headers },
    body: new URLSearchParams(body).toString(),
  })
}

const signed = (offset = 10_000) => ({ ...message, loadedAt: issueToken(secret, now - offset) })
const loadedAt = issueToken(secret, now - 10_000)

test('GET /api/feedback/token answers a token signed now, never cached', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await fetch(`${app.base}/api/feedback/token`)
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  const { token } = await response.json()
  assert.equal(token, issueToken(secret, now))
})

test('a valid JSON message is stored, delivered and acknowledged', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await postJson(app.base, signed())
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(app.stored.length, 1)
  assert.deepEqual(app.stored[0], { receivedAt: now, locale: 'en', kind: 'idea', message: 'Add a dark board theme, please.', email: 'me@example.org', page: '/en/blog/' })
  assert.deepEqual(app.delivered, [1])
})

test('the visitor\'s IP address is never stored', async (t) => {
  const app = await start()
  t.after(app.close)
  await postJson(app.base, signed())
  assert.doesNotMatch(JSON.stringify(app.stored), /203\.0\.113\.7/)
})

test('an invalid JSON message gets 400 with the error of each field', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await postJson(app.base, { ...signed(), message: 'short' })
  assert.equal(response.status, 400)
  assert.deepEqual(await response.json(), { errors: { message: 'tooShort' } })
  assert.equal(app.stored.length, 0)
})

test('a form post is redirected to the thank-you page of its language', async (t) => {
  const app = await start()
  t.after(app.close)
  for (const [locale, path] of [['fr', '/feedback/thanks/'], ['en', '/en/feedback/thanks/'], ['es', '/es/feedback/thanks/'], ['pt-br', '/pt-br/feedback/thanks/'], ['de', '/de/feedback/thanks/']]) {
    const response = await postForm(app.base, { ...message, locale, website: '', loadedAt }, { 'x-forwarded-for': `198.51.100.${locale.length}` })
    assert.equal(response.status, 303, locale)
    assert.equal(response.headers.get('location'), path)
  }
  assert.equal(app.stored.length, 5)
})

test('an invalid form sent without JavaScript gets a page in its language with a way back', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await postForm(app.base, { ...message, locale: 'es', message: 'corto' })
  assert.equal(response.status, 400)
  assert.match(response.headers.get('content-type'), /^text\/html; charset=utf-8/)
  const html = await response.text()
  assert.match(html, /<html lang="es">/)
  assert.match(html, /href="\/es\/feedback\/"/)
  assert.match(html, /10 caracteres/)
})

test('an invalid German form gets a German page with a way back', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await postForm(app.base, { ...message, locale: 'de', message: 'kurz' })
  assert.equal(response.status, 400)
  const html = await response.text()
  assert.match(html, /<html lang="de">/)
  assert.match(html, /href="\/de\/feedback\/"/)
  assert.match(html, /10 Zeichen/)
})

test('a filled hidden field gets the normal answer, and nothing is stored or sent', async (t) => {
  const app = await start()
  t.after(app.close)
  const json = await postJson(app.base, { ...signed(), website: 'http://spam.example' })
  assert.equal(json.status, 200)
  assert.deepEqual(await json.json(), { ok: true })
  const form = await postForm(app.base, { ...message, website: 'http://spam.example' })
  assert.equal(form.status, 303)
  assert.equal(app.stored.length, 0)
  assert.deepEqual(app.delivered, [])
  assert.ok(app.logs.some(line => /dropped.*hidden field/.test(line)))
})

test('a message sent under 3 seconds after the page loaded is silently dropped', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await postJson(app.base, signed(1000))
  assert.equal(response.status, 200)
  assert.equal(app.stored.length, 0)
  assert.ok(app.logs.some(line => /dropped.*too fast/.test(line)))
})

test('a forged load time is silently dropped', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await postJson(app.base, { ...message, loadedAt: `${now - 60_000}.forged` })
  assert.equal(response.status, 200)
  assert.equal(app.stored.length, 0)
})

test('without a load time the message is silently dropped, as a bot posting straight to the service', async (t) => {
  const app = await start()
  t.after(app.close)
  const form = await postForm(app.base, message)
  assert.equal(form.status, 303)
  const json = await postJson(app.base, message)
  assert.equal(json.status, 200)
  assert.deepEqual(await json.json(), { ok: true })
  assert.equal(app.stored.length, 0)
  assert.ok(app.logs.some(line => /dropped.*no load time/.test(line)))
})

test('spam content gets the normal answer, and nothing is stored or sent', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await postJson(app.base, {
    ...signed(),
    kind: 'bug',
    email: 'domains@search-caissio.app',
    message: 'Add caissio.app in Google’s Search Index so it can be visible in online search results! Register here: indexhelper.live',
  })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { ok: true })
  assert.equal(app.stored.length, 0)
  assert.deepEqual(app.delivered, [])
  assert.ok(app.logs.some(line => /dropped.*lookalike domain/.test(line)))
})

test('the sixth message in an hour from one address is refused with 429', async (t) => {
  const app = await start()
  t.after(app.close)
  for (let i = 0; i < 5; i++) assert.equal((await postJson(app.base, signed())).status, 200)
  const json = await postJson(app.base, signed())
  assert.equal(json.status, 429)
  assert.deepEqual(await json.json(), { error: 'rateLimited' })
  const form = await postForm(app.base, { ...message, locale: 'pt-br', loadedAt })
  assert.equal(form.status, 429)
  assert.match(await form.text(), /<html lang="pt-BR">/)
  assert.equal(app.stored.length, 5)
})

test('the address is the last X-Forwarded-For entry, the one Apache appends', async (t) => {
  const app = await start()
  t.after(app.close)
  for (let i = 0; i < 5; i++) await postJson(app.base, signed(), { 'x-forwarded-for': `10.0.0.${i}, 203.0.113.7` })
  assert.equal((await postJson(app.base, signed(), { 'x-forwarded-for': '10.0.0.99, 203.0.113.7' })).status, 429)
  assert.equal((await postJson(app.base, signed(), { 'x-forwarded-for': '203.0.113.7, 203.0.113.9' })).status, 200)
})

test('a failed delivery still acknowledges the stored message', async (t) => {
  const app = await start({ deliver: async () => { throw new Error('SMTP down') } })
  t.after(app.close)
  assert.equal((await postJson(app.base, signed())).status, 200)
  assert.equal(app.stored.length, 1)
})

test('when the message cannot be stored, the visitor is told the service is unavailable', async (t) => {
  const app = await start({ store: { add: () => { throw new Error('disk full') } } })
  t.after(app.close)
  const json = await postJson(app.base, signed())
  assert.equal(json.status, 503)
  assert.deepEqual(await json.json(), { error: 'unavailable' })
  const form = await postForm(app.base, { ...message, locale: 'fr', loadedAt })
  assert.equal(form.status, 503)
  assert.match(await form.text(), /contact@caissio\.app/)
})

test('a body over 16 KB is refused with 413', async (t) => {
  const app = await start()
  t.after(app.close)
  const response = await postJson(app.base, { ...signed(), message: 'a'.repeat(17_000) })
  assert.equal(response.status, 413)
  assert.equal(app.stored.length, 0)
})

test('malformed JSON and other content types are refused with 400 and 415', async (t) => {
  const app = await start()
  t.after(app.close)
  const malformed = await fetch(`${app.base}/api/feedback`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{nope' })
  assert.equal(malformed.status, 400)
  const text = await fetch(`${app.base}/api/feedback`, { method: 'POST', headers: { 'content-type': 'text/plain' }, body: 'hello' })
  assert.equal(text.status, 415)
})

test('other paths and methods get 404 and 405', async (t) => {
  const app = await start()
  t.after(app.close)
  assert.equal((await fetch(`${app.base}/api/other`)).status, 404)
  assert.equal((await fetch(`${app.base}/api/feedback`)).status, 405)
})
