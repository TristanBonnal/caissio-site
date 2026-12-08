// Signed load time of the form (design D2): the page fetches a token when it loads, and a
// message sent less than 3 seconds later is a bot's. The signature stops forged times.
import { createHmac, timingSafeEqual } from 'node:crypto'
import { minimumFillMs } from './timing.mjs'

export { minimumFillMs }

const sign = (secret, time) => createHmac('sha256', secret).update(String(time)).digest('base64url')

export function issueToken(secret, now) {
  return `${now}.${sign(secret, now)}`
}

// 'ok', 'missing' (no JavaScript ran), 'tooFast' or 'invalid'.
export function checkToken(secret, token, now) {
  if (token === undefined || token === null || token === '') return 'missing'
  if (typeof token !== 'string') return 'invalid'
  const match = /^(\d{1,15})\.([\w-]{43})$/.exec(token)
  if (!match) return 'invalid'
  const expected = Buffer.from(sign(secret, match[1]))
  if (!timingSafeEqual(expected, Buffer.from(match[2]))) return 'invalid'
  const loadedAt = Number(match[1])
  if (loadedAt > now) return 'invalid'
  return now - loadedAt < minimumFillMs ? 'tooFast' : 'ok'
}
