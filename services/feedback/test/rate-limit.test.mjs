import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createRateLimiter } from '../src/rate-limit.mjs'

const hour = 3_600_000
const start = Date.UTC(2026, 11, 4, 12, 0, 0)

test('five messages an hour pass, the sixth is refused', () => {
  const limiter = createRateLimiter({ limit: 5, windowMs: hour })
  for (let i = 0; i < 5; i++) assert.equal(limiter.take('203.0.113.7', start + i * 1000), true)
  assert.equal(limiter.take('203.0.113.7', start + 10_000), false)
})

test('each address has its own count', () => {
  const limiter = createRateLimiter({ limit: 5, windowMs: hour })
  for (let i = 0; i < 5; i++) limiter.take('203.0.113.7', start)
  assert.equal(limiter.take('203.0.113.8', start), true)
})

test('the window slides: a message counts for one hour after it was sent', () => {
  const limiter = createRateLimiter({ limit: 5, windowMs: hour })
  limiter.take('2001:db8::1', start)
  for (let i = 1; i < 5; i++) limiter.take('2001:db8::1', start + 30 * 60_000)
  assert.equal(limiter.take('2001:db8::1', start + hour - 1), false)
  assert.equal(limiter.take('2001:db8::1', start + hour), true)
  assert.equal(limiter.take('2001:db8::1', start + hour + 1), false)
})

test('a refused attempt does not extend the wait', () => {
  const limiter = createRateLimiter({ limit: 5, windowMs: hour })
  for (let i = 0; i < 5; i++) limiter.take('203.0.113.7', start)
  for (let i = 1; i <= 10; i++) limiter.take('203.0.113.7', start + i * 60_000)
  assert.equal(limiter.take('203.0.113.7', start + hour), true)
})

test('sweeping forgets addresses whose messages are all older than an hour', () => {
  const limiter = createRateLimiter({ limit: 5, windowMs: hour })
  limiter.take('203.0.113.7', start)
  limiter.take('203.0.113.8', start + 30 * 60_000)
  limiter.sweep(start + hour)
  assert.equal(limiter.size(), 1)
})
