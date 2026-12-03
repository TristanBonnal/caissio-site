// Writes the Content-Security-Policy of a build as one Apache directive (design D5 of the
// host-on-raspberry-pi change), with a SHA-256 hash for each inline executable script.
// Usage: node scripts/build-csp.mjs [publicDir] [outFile]
import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const publicDirectory = process.argv[2] ?? fileURLToPath(new URL('../.output/public/', import.meta.url))
const outFile = process.argv[3] ?? fileURLToPath(new URL('../.output/apache-csp.conf', import.meta.url))

// Script types the browser executes or parses as code, and so checks against script-src.
const executableTypes = new Set(['', 'text/javascript', 'application/javascript', 'module', 'importmap'])

function inlineExecutableScripts(html) {
  const scripts = []
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc\s*=/.test(attributes)) continue
    const type = (/\stype\s*=\s*"([^"]*)"/.exec(attributes)?.[1] ?? '').trim().toLowerCase()
    if (executableTypes.has(type)) scripts.push(body)
  }
  return scripts
}

const hashes = new Set()
const entries = await readdir(publicDirectory, { recursive: true, withFileTypes: true })
for (const entry of entries) {
  if (!entry.isFile() || !entry.name.endsWith('.html')) continue
  const html = await readFile(join(entry.parentPath, entry.name), 'utf8')
  for (const body of inlineExecutableScripts(html)) {
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`)
  }
}

const policy = [
  "default-src 'self'",
  ['script-src', "'self'", ...[...hashes].sort()].join(' '),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ')

await writeFile(outFile, `Header always set Content-Security-Policy "${policy}"\n`)
console.log(`Content security policy with ${hashes.size} script hashes written to ${outFile}`)
