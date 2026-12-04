// Messages on disk (design D3): one SQLite file, through Node's built-in driver, so the
// service has no native module to build on the server. No IP address is ever written.
import { DatabaseSync } from 'node:sqlite'

const schema = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY,
  received_at INTEGER NOT NULL,
  locale TEXT NOT NULL,
  page TEXT,
  kind TEXT NOT NULL,
  message TEXT NOT NULL,
  email TEXT,
  mailed_at INTEGER
);
CREATE INDEX IF NOT EXISTS messages_received_at ON messages (received_at);
`

const toRow = record => record && {
  id: record.id,
  receivedAt: record.received_at,
  locale: record.locale,
  page: record.page,
  kind: record.kind,
  message: record.message,
  email: record.email,
  mailedAt: record.mailed_at,
}

// The same day and time, `months` calendar months earlier (clamped to the month's last day).
export function monthsBefore(time, months) {
  const date = new Date(time)
  const day = date.getUTCDate()
  date.setUTCDate(1)
  date.setUTCMonth(date.getUTCMonth() - months)
  const lastDay = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)).getUTCDate()
  date.setUTCDate(Math.min(day, lastDay))
  return date.getTime()
}

export function openStore(path) {
  const db = new DatabaseSync(path)
  // The service and the maintenance timer open the file at the same time.
  db.exec('PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000;')
  db.exec(schema)

  const insert = db.prepare('INSERT INTO messages (received_at, locale, page, kind, message, email) VALUES (?, ?, ?, ?, ?, ?)')
  const select = db.prepare('SELECT * FROM messages WHERE id = ?')
  const pending = db.prepare('SELECT * FROM messages WHERE mailed_at IS NULL AND received_at < ? ORDER BY received_at, id')
  const mailed = db.prepare('UPDATE messages SET mailed_at = ? WHERE id = ?')
  const expired = db.prepare('DELETE FROM messages WHERE received_at < ?')

  return {
    add({ receivedAt, locale, page, kind, message, email }) {
      return Number(insert.run(receivedAt, locale, page ?? null, kind, message, email ?? null).lastInsertRowid)
    },
    get: id => toRow(select.get(id)),
    unmailed: before => pending.all(before).map(toRow),
    markMailed(id, at) {
      mailed.run(at, id)
    },
    purge: before => Number(expired.run(before).changes),
    vacuum() {
      db.exec('VACUUM')
    },
    columns: () => db.prepare('PRAGMA table_info(messages)').all().map(column => column.name),
    close() {
      db.close()
    },
  }
}
