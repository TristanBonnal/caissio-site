import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import nodemailer from 'nodemailer'
import { SMTPServer } from 'smtp-server'
import { composeMail, createDelivery } from '../src/delivery.mjs'
import { maintain } from '../src/maintain.mjs'
import { openStore } from '../src/store.mjs'

const now = Date.UTC(2026, 11, 4, 12, 0, 0)
const addresses = { from: 'Caïssio feedback <contact@caissio.app>', to: 'contact@caissio.app' }
const idea = { receivedAt: now, locale: 'en', kind: 'idea', message: 'Add a dark board theme,\nplease.', email: 'me@example.org', page: '/en/blog/' }

// A local SMTP server that keeps what it receives.
async function fakeSmtp(t, { reject = false } = {}) {
  const received = []
  const server = new SMTPServer({
    authOptional: true,
    disabledCommands: ['STARTTLS'],
    logger: false,
    onRcptTo(address, session, callback) {
      callback(reject ? Object.assign(new Error('Mailbox unavailable'), { responseCode: 451 }) : null)
    },
    onData(stream, session, callback) {
      const chunks = []
      stream.on('data', chunk => chunks.push(chunk))
      stream.on('end', () => {
        received.push({ envelope: session.envelope, raw: Buffer.concat(chunks).toString('utf8') })
        callback()
      })
    },
  })
  server.listen(0, '127.0.0.1')
  await once(server.server, 'listening')
  t.after(() => server.close())
  const transport = nodemailer.createTransport({ host: '127.0.0.1', port: server.server.address().port, secure: false, ignoreTLS: true })
  return { received, transport }
}

function tempStore(t) {
  const directory = mkdtempSync(join(tmpdir(), 'feedback-delivery-'))
  const store = openStore(join(directory, 'feedback.db'))
  t.after(() => {
    store.close()
    rmSync(directory, { recursive: true, force: true })
  })
  return store
}

const silent = () => {}

test('the e-mail states subject, message, language and page, and replies to the visitor', () => {
  const mail = composeMail({ id: 7, ...idea }, addresses)
  assert.equal(mail.from, addresses.from)
  assert.equal(mail.to, addresses.to)
  assert.equal(mail.replyTo, 'me@example.org')
  assert.equal(mail.subject, '[Caïssio feedback] idea (en)')
  assert.match(mail.text, /^Subject: idea$/m)
  assert.match(mail.text, /^Language: en$/m)
  assert.match(mail.text, /^Page: \/en\/blog\/$/m)
  assert.match(mail.text, /^Reply to: me@example\.org$/m)
  assert.match(mail.text, /^Received: 2026-12-04T12:00:00\.000Z$/m)
  assert.match(mail.text, /\n\nAdd a dark board theme,\nplease\.\n$/)
})

test('without an e-mail address, there is no reply-to and the text says so', () => {
  const mail = composeMail({ id: 7, ...idea, email: null, page: null }, addresses)
  assert.equal(mail.replyTo, undefined)
  assert.match(mail.text, /^Reply to: none given$/m)
  assert.match(mail.text, /^Page: unknown$/m)
})

test('a stored message is mailed and marked as mailed', async (t) => {
  const smtp = await fakeSmtp(t)
  const store = tempStore(t)
  const delivery = createDelivery({ store, transport: smtp.transport, addresses, now: () => now + 5000, log: silent })
  const id = store.add(idea)
  await delivery.deliver(id)
  assert.equal(smtp.received.length, 1)
  assert.deepEqual(smtp.received[0].envelope.rcptTo.map(r => r.address), ['contact@caissio.app'])
  assert.match(smtp.received[0].raw, /^Reply-To: me@example\.org\r$/m)
  assert.match(smtp.received[0].raw, /^Subject: =\?UTF-8\?/m)
  assert.equal(store.get(id).mailedAt, now + 5000)
})

test('a failed send leaves the message unmailed, and maintenance retries it', async (t) => {
  const down = await fakeSmtp(t, { reject: true })
  const store = tempStore(t)
  const id = store.add(idea)
  await assert.rejects(createDelivery({ store, transport: down.transport, addresses, now: () => now, log: silent }).deliver(id))
  assert.equal(store.get(id).mailedAt, null)

  const up = await fakeSmtp(t)
  const later = now + 10 * 60_000
  const report = await maintain({ store, transport: up.transport, addresses, now: () => later, log: silent })
  assert.equal(up.received.length, 1)
  assert.equal(store.get(id).mailedAt, later)
  assert.equal(report.mailed, 1)
})

test('maintenance leaves a message just received to the service, which is sending it', async (t) => {
  const smtp = await fakeSmtp(t)
  const store = tempStore(t)
  store.add({ ...idea, receivedAt: now - 60_000 })
  const report = await maintain({ store, transport: smtp.transport, addresses, now: () => now, log: silent })
  assert.equal(report.mailed, 0)
  assert.equal(smtp.received.length, 0)
})

test('maintenance deletes a 13-month-old message and keeps an 11-month-old one', async (t) => {
  const smtp = await fakeSmtp(t)
  const store = tempStore(t)
  const old = store.add({ ...idea, receivedAt: Date.UTC(2025, 10, 4) })
  const recent = store.add({ ...idea, receivedAt: Date.UTC(2026, 0, 4) })
  store.markMailed(old, Date.UTC(2025, 10, 4))
  store.markMailed(recent, Date.UTC(2026, 0, 4))
  const report = await maintain({ store, transport: smtp.transport, addresses, now: () => now, log: silent })
  assert.equal(report.deleted, 1)
  assert.equal(store.get(old), undefined)
  assert.ok(store.get(recent))
})

test('a message never mailed is still deleted after 12 months', async (t) => {
  const down = await fakeSmtp(t, { reject: true })
  const store = tempStore(t)
  const old = store.add({ ...idea, receivedAt: Date.UTC(2025, 10, 4) })
  await maintain({ store, transport: down.transport, addresses, now: () => now, log: silent })
  assert.equal(store.get(old), undefined)
})
