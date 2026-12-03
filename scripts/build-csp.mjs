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

function decodeEntities(text) {
  return text
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, '\'').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

// Inline event handler attributes (on…="…") of every tag, as the browser reads them.
// @nuxt/image renders onerror="this.setAttribute('data-error', 1)" on each image.
function inlineEventHandlers(html) {
  const handlers = []
  const withoutScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  for (const [tag] of withoutScripts.matchAll(/<[a-zA-Z][^>]*>/g)) {
    for (const [, , doubleQuoted, singleQuoted] of tag.matchAll(/\son([a-z]+)=(?:"([^"]*)"|'([^']*)')/g)) {
      handlers.push(decodeEntities(doubleQuoted ?? singleQuoted))
    }
  }
  return handlers
}

const sha256 = text => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`

const scriptHashes = new Set()
const handlerHashes = new Set()
const entries = await readdir(publicDirectory, { recursive: true, withFileTypes: true })
for (const entry of entries) {
  if (!entry.isFile() || !entry.name.endsWith('.html')) continue
  const html = await readFile(join(entry.parentPath, entry.name), 'utf8')
  for (const body of inlineExecutableScripts(html)) scriptHashes.add(sha256(body))
  for (const handler of inlineEventHandlers(html)) handlerHashes.add(sha256(handler))
}

// 'unsafe-hashes' lets hashes match event handler attributes too; only hashed code runs.
const policy = [
  "default-src 'self'",
  ['script-src', "'self'", ...(handlerHashes.size ? ["'unsafe-hashes'"] : []), ...[...new Set([...scriptHashes, ...handlerHashes])].sort()].join(' '),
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
console.log(`Content security policy with ${scriptHashes.size} script and ${handlerHashes.size} event handler hashes written to ${outFile}`)
