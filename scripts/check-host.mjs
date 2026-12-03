// Fails while the legal notice's host details are incomplete, so the site is never
// published without them. Reads the same variables as the build (scripts/legal-host.mjs).
import { legalHostFromEnv, missingHostVariables } from './legal-host.mjs'

const missing = missingHostVariables(legalHostFromEnv())

if (missing.length) {
  console.error(`Legal notice host details missing: ${missing.join(', ')}`)
  process.exit(1)
}
console.log('Host details complete.')
