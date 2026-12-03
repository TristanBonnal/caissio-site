import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const script = fileURLToPath(new URL('./check-host.mjs', import.meta.url))

function runWithHost(host) {
  const directory = mkdtempSync(join(tmpdir(), 'check-host-'))
  const configPath = join(directory, 'app.config.ts')
  writeFileSync(configPath, `export default defineAppConfig({\n  publisher: { name: 'X' },\n  host: ${JSON.stringify(host)} as { name: string, address: string, phone: string },\n})\n`)
  return spawnSync(process.execPath, [script, configPath], { encoding: 'utf8' })
}

test('passes when name, address and phone are set', () => {
  const result = runWithHost({ name: 'Host', address: '1 rue X, 75000 Paris', phone: '+33 1 23 45 67 89' })
  assert.equal(result.status, 0, result.stderr)
})

test('fails naming the empty phone', () => {
  const result = runWithHost({ name: 'Host', address: '1 rue X, 75000 Paris', phone: '' })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /host\.phone/)
  assert.doesNotMatch(result.stderr, /host\.name|host\.address/)
})

test('fails naming every empty field, blank strings included', () => {
  const result = runWithHost({ name: '  ', address: '', phone: '' })
  assert.equal(result.status, 1)
  for (const field of ['host.name', 'host.address', 'host.phone']) assert.match(result.stderr, new RegExp(field.replace('.', '\\.')))
})

test('fails when the host entry is missing', () => {
  const result = runWithHost(null)
  assert.equal(result.status, 1)
  assert.match(result.stderr, /host\.name/)
})

test('reads the real app config by default', () => {
  const result = spawnSync(process.execPath, [script], { encoding: 'utf8' })
  assert.ok([0, 1].includes(result.status), result.stderr)
  assert.doesNotMatch(result.stderr, /Error:|ERR_/)
})
