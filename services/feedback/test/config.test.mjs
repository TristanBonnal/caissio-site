import { test } from 'node:test'
import assert from 'node:assert/strict'
import { loadConfig } from '../src/config.mjs'

const complete = {
  FEEDBACK_SECRET: 'x'.repeat(32),
  SMTP_USER: 'contact@caissio.app',
  SMTP_PASSWORD: 'secret',
}

test('defaults match the server layout and OVH\'s SMTP submission', () => {
  assert.deepEqual(loadConfig(complete), {
    host: '127.0.0.1',
    port: 3200,
    database: '/var/lib/caissio-feedback/feedback.db',
    secret: 'x'.repeat(32),
    smtp: { host: 'ssl0.ovh.net', port: 465, secure: true, auth: { user: 'contact@caissio.app', pass: 'secret' } },
    addresses: { from: 'Caïssio feedback <contact@caissio.app>', to: 'contact@caissio.app' },
    contact: 'contact@caissio.app',
  })
})

test('each setting can be overridden', () => {
  const config = loadConfig({ ...complete, FEEDBACK_PORT: '4000', FEEDBACK_DATABASE: '/tmp/f.db', SMTP_HOST: 'localhost', SMTP_PORT: '587', MAIL_FROM: 'a@b.c', MAIL_TO: 'd@e.f' })
  assert.equal(config.port, 4000)
  assert.equal(config.database, '/tmp/f.db')
  assert.deepEqual(config.smtp, { host: 'localhost', port: 587, secure: false, auth: { user: 'contact@caissio.app', pass: 'secret' } })
  assert.deepEqual(config.addresses, { from: 'a@b.c', to: 'd@e.f' })
  assert.equal(config.contact, 'd@e.f')
})

test('a missing credential or a short secret stops the service, naming the variables', () => {
  assert.throws(() => loadConfig({}), /FEEDBACK_SECRET, SMTP_USER, SMTP_PASSWORD/)
  assert.throws(() => loadConfig({ ...complete, FEEDBACK_SECRET: 'short' }), /FEEDBACK_SECRET.*32/)
})
