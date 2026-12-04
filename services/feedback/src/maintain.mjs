// Run by caissio-feedback-maintain.timer (design D3): deletes messages older than 12 months,
// then mails those a failed send left behind. Messages younger than 5 minutes are left to the
// service, which is sending them.
import { pathToFileURL } from 'node:url'
import { createDelivery } from './delivery.mjs'
import { monthsBefore } from './store.mjs'

export const retentionMonths = 12
const graceMs = 5 * 60_000

export async function maintain({ store, transport, addresses, now = Date.now, log = console.log }) {
  const time = now()
  const deleted = store.purge(monthsBefore(time, retentionMonths))
  if (deleted) store.vacuum()
  const delivery = createDelivery({ store, transport, addresses, now, log })
  const { mailed, failed } = await delivery.deliverPending(time - graceMs)
  log(`feedback maintenance: ${deleted} deleted, ${mailed} mailed, ${failed} still unmailed`)
  return { deleted, mailed, failed }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { loadConfig, openResources } = await import('./config.mjs')
  const { store, transport, addresses } = openResources(loadConfig(process.env))
  try {
    const { failed } = await maintain({ store, transport, addresses })
    process.exitCode = failed ? 1 : 0
  }
  finally {
    store.close()
    transport.close()
  }
}
