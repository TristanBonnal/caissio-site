// HTTP handler of the feedback service (design D1, D2): Apache proxies /api/feedback to it.
// JSON requests come from the page's script; form posts come from browsers without JavaScript.
import { checkToken, issueToken } from './token.mjs'
import { spamReason } from './spam.mjs'
import { validateFeedback } from './validate.mjs'
import { errorPage, localePrefix } from './pages.mjs'

export const maxBodyBytes = 16 * 1024

class HttpError extends Error {
  constructor(status) {
    super(`HTTP ${status}`)
    this.status = status
  }
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    const chunks = []
    let size = 0
    request.on('data', (chunk) => {
      size += chunk.length
      if (size > maxBodyBytes) {
        reject(new HttpError(413))
        request.resume()
        return
      }
      chunks.push(chunk)
    })
    request.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    request.on('error', reject)
  })
}

async function readFields(request) {
  const type = (request.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase()
  if (type !== 'application/json' && type !== 'application/x-www-form-urlencoded') throw new HttpError(415)
  const body = await readBody(request)
  if (type === 'application/x-www-form-urlencoded') {
    return { fields: Object.fromEntries(new URLSearchParams(body)), json: false }
  }
  try {
    const fields = JSON.parse(body)
    if (!fields || typeof fields !== 'object' || Array.isArray(fields)) throw new Error('not an object')
    return { fields, json: true }
  }
  catch {
    throw new HttpError(400)
  }
}

// Apache's mod_proxy appends the client's address to X-Forwarded-For: the last entry is the
// only one a visitor cannot forge.
function clientAddress(request) {
  const forwarded = request.headers['x-forwarded-for']
  if (forwarded) return forwarded.split(',').at(-1).trim()
  return request.socket.remoteAddress
}

function send(response, status, headers, body = '') {
  response.writeHead(status, { 'cache-control': 'no-store', ...headers })
  response.end(body)
}

const sendJson = (response, status, value) => send(response, status, { 'content-type': 'application/json' }, JSON.stringify(value))
const sendPage = (response, status, html) => send(response, status, { 'content-type': 'text/html; charset=utf-8' }, html)

export function createHandler({ store, deliver, secret, limiter, now = Date.now, log = console.log, contact = 'contact@caissio.app' }) {
  function answer(response, json, locale, outcome) {
    if (outcome.kind === 'ok') {
      if (json) sendJson(response, 200, { ok: true })
      else send(response, 303, { location: `${localePrefix(locale)}/feedback/thanks/` })
      return
    }
    const status = { invalid: 400, rateLimited: 429, unavailable: 503 }[outcome.kind]
    if (json) {
      sendJson(response, status, outcome.kind === 'invalid' ? { errors: outcome.errors } : { error: outcome.kind })
    }
    else {
      sendPage(response, status, errorPage({ locale, kind: outcome.kind, errors: outcome.errors, contact }))
    }
  }

  async function receive(request, response) {
    const { fields, json } = await readFields(request)
    const result = validateFeedback(fields)
    const locale = typeof fields.locale === 'string' ? fields.locale : 'fr'
    if (!result.ok) return answer(response, json, locale, { kind: 'invalid', errors: result.errors })

    const time = now()
    if (!limiter.take(clientAddress(request), time)) return answer(response, json, locale, { kind: 'rateLimited' })

    // Bots get the normal answer, so that they learn nothing; only a count goes to the journal.
    if (fields.website !== undefined && fields.website !== '') {
      log('feedback: dropped a message, hidden field filled')
      return answer(response, json, locale, { kind: 'ok' })
    }
    // The page sends only once it holds a token: a message without one was posted straight here.
    const timing = checkToken(secret, fields.loadedAt, time)
    if (timing !== 'ok') {
      log(`feedback: dropped a message, ${{ missing: 'no load time', tooFast: 'sent too fast', invalid: 'forged load time' }[timing]}`)
      return answer(response, json, locale, { kind: 'ok' })
    }
    const spam = spamReason(result.value)
    if (spam) {
      log(`feedback: dropped a message, ${spam}`)
      return answer(response, json, locale, { kind: 'ok' })
    }

    let id
    try {
      id = store.add({ receivedAt: time, ...result.value })
    }
    catch (error) {
      log(`feedback: could not store a message: ${error.message}`)
      return answer(response, json, locale, { kind: 'unavailable' })
    }
    answer(response, json, locale, { kind: 'ok' })
    deliver(id).catch(error => log(`feedback: message ${id} not mailed yet: ${error.message}`))
  }

  return async function handle(request, response) {
    const path = new URL(request.url, 'http://localhost').pathname
    try {
      if (path === '/api/feedback/token') {
        if (request.method !== 'GET') return send(response, 405, { allow: 'GET' })
        return sendJson(response, 200, { token: issueToken(secret, now()) })
      }
      if (path === '/api/feedback') {
        if (request.method !== 'POST') return send(response, 405, { allow: 'POST' })
        return await receive(request, response)
      }
      send(response, 404, {})
    }
    catch (error) {
      if (error instanceof HttpError) return send(response, error.status, { connection: 'close' })
      log(`feedback: ${error.stack ?? error}`)
      if (!response.headersSent) send(response, 500, {})
    }
  }
}
