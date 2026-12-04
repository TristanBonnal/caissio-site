import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkToken, issueToken } from '../src/token.mjs'

const secret = 'a-test-secret-of-enough-length-0123456789'
const loadedAt = Date.UTC(2026, 11, 4, 12, 0, 0)

test('a token signed 3 seconds or more before sending is accepted', () => {
  const token = issueToken(secret, loadedAt)
  assert.equal(checkToken(secret, token, loadedAt + 3000), 'ok')
  assert.equal(checkToken(secret, token, loadedAt + 3_600_000), 'ok')
})

test('a token used under 3 seconds is too fast', () => {
  assert.equal(checkToken(secret, issueToken(secret, loadedAt), loadedAt + 2999), 'tooFast')
})

test('no token is reported as missing (form sent without JavaScript)', () => {
  assert.equal(checkToken(secret, undefined, loadedAt), 'missing')
  assert.equal(checkToken(secret, '', loadedAt), 'missing')
})

test('a forged, altered or foreign token is invalid', () => {
  const token = issueToken(secret, loadedAt)
  const [time, signature] = token.split('.')
  assert.equal(checkToken(secret, `${Number(time) - 60_000}.${signature}`, loadedAt + 10_000), 'invalid')
  assert.equal(checkToken(secret, `${time}.${signature.slice(0, -2)}AA`, loadedAt + 10_000), 'invalid')
  assert.equal(checkToken('another-secret-of-enough-length-012345678', token, loadedAt + 10_000), 'invalid')
  for (const garbage of ['abc', '123', '123.', '.abc', '1.2.3', 42, ['x']]) {
    assert.equal(checkToken(secret, garbage, loadedAt + 10_000), 'invalid', String(garbage))
  }
})

test('a token from the future is invalid', () => {
  assert.equal(checkToken(secret, issueToken(secret, loadedAt + 60_000), loadedAt), 'invalid')
})
