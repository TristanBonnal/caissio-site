import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { monthsBefore, openStore } from '../src/store.mjs'

const now = Date.UTC(2026, 11, 4, 12, 0, 0)
const message = { locale: 'fr', kind: 'bug', message: 'Le plateau ne tourne plus.', email: null, page: '/blog/' }

function tempStore(t) {
  const directory = mkdtempSync(join(tmpdir(), 'feedback-store-'))
  const path = join(directory, 'feedback.db')
  const store = openStore(path)
  t.after(() => {
    store.close()
    rmSync(directory, { recursive: true, force: true })
  })
  return { store, path }
}

test('a stored message reads back with every field and no mailing date', (t) => {
  const { store } = tempStore(t)
  const id = store.add({ receivedAt: now, ...message, email: 'joueur@exemple.fr' })
  assert.deepEqual(store.get(id), { id, receivedAt: now, ...message, email: 'joueur@exemple.fr', mailedAt: null })
})

test('the table has no column for an IP address', (t) => {
  const { store } = tempStore(t)
  assert.deepEqual(store.columns(), ['id', 'received_at', 'locale', 'page', 'kind', 'message', 'email', 'mailed_at'])
})

test('messages survive a restart of the service', (t) => {
  const { store, path } = tempStore(t)
  const id = store.add({ receivedAt: now, ...message })
  const reopened = openStore(path)
  t.after(() => reopened.close())
  assert.equal(reopened.get(id).message, message.message)
})

test('unmailed lists the messages not mailed yet, received before a time, oldest first', (t) => {
  const { store } = tempStore(t)
  const first = store.add({ receivedAt: now - 60_000, ...message })
  const second = store.add({ receivedAt: now - 30_000, ...message })
  const mailed = store.add({ receivedAt: now - 90_000, ...message })
  store.add({ receivedAt: now, ...message })
  store.markMailed(mailed, now)
  assert.deepEqual(store.unmailed(now - 1).map(row => row.id), [first, second])
  assert.equal(store.get(mailed).mailedAt, now)
})

test('purge deletes messages received before the cutoff and keeps the others', (t) => {
  const { store } = tempStore(t)
  const old = store.add({ receivedAt: Date.UTC(2025, 10, 4), ...message })
  const recent = store.add({ receivedAt: Date.UTC(2026, 0, 4), ...message })
  assert.equal(store.purge(monthsBefore(now, 12)), 1)
  assert.equal(store.get(old), undefined)
  assert.ok(store.get(recent))
  store.vacuum()
})

test('monthsBefore counts calendar months', () => {
  assert.equal(monthsBefore(now, 12), Date.UTC(2025, 11, 4, 12, 0, 0))
  assert.equal(monthsBefore(Date.UTC(2026, 2, 31), 1), Date.UTC(2026, 1, 28))
})
