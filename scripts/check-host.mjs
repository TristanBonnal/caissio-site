// Fails while the legal notice's host details are incomplete, so the site is never
// published without them. Usage: node scripts/check-host.mjs [path/to/app.config.ts]
import { fileURLToPath, pathToFileURL } from 'node:url'

const configPath = process.argv[2] ?? fileURLToPath(new URL('../app/app.config.ts', import.meta.url))

// app.config.ts calls Nuxt's auto-imported defineAppConfig; outside Nuxt it is the identity.
globalThis.defineAppConfig = config => config
const { default: appConfig } = await import(pathToFileURL(configPath).href)

const missing = ['name', 'address', 'phone']
  .filter(field => typeof appConfig.host?.[field] !== 'string' || appConfig.host[field].trim() === '')
  .map(field => `host.${field}`)

if (missing.length) {
  console.error(`Legal notice host details missing in app.config.ts: ${missing.join(', ')}`)
  process.exit(1)
}
console.log('Host details complete.')
