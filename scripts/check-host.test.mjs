import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { legalHostFromEnv, missingHostVariables } from './legal-host.mjs'

const script = fileURLToPath(new URL('./check-host.mjs', import.meta.url))
const complete = { LEGAL_HOST_NAME: 'Host', LEGAL_HOST_ADDRESS: '1 rue X, 75000 Paris', LEGAL_HOST_PHONE: '+33 1 23 45 67 89' }

function runWithEnv(hostEnv) {
  const env = { ...process.env }
  for (const key of Object.keys(complete)) delete env[key]
  return spawnSync(process.execPath, [script], { encoding: 'utf8', env: { ...env, ...hostEnv } })
}

test('reads the three details from the environment, trimmed', () => {
  assert.deepEqual(legalHostFromEnv({ ...complete, LEGAL_HOST_NAME: '  Host  ' }), { name: 'Host', address: '1 rue X, 75000 Paris', phone: '+33 1 23 45 67 89' })
})

test('unset variables read as empty strings', () => {
  assert.deepEqual(legalHostFromEnv({}), { name: '', address: '', phone: '' })
})

test('names the variable of each empty detail', () => {
  assert.deepEqual(missingHostVariables({ name: 'Host', address: '', phone: '' }), ['LEGAL_HOST_ADDRESS', 'LEGAL_HOST_PHONE'])
  assert.deepEqual(missingHostVariables(legalHostFromEnv(complete)), [])
})

test('passes when name, address and phone are set', () => {
  const result = runWithEnv(complete)
  assert.equal(result.status, 0, result.stderr)
})

test('fails naming the empty phone', () => {
  const result = runWithEnv({ ...complete, LEGAL_HOST_PHONE: '' })
  assert.equal(result.status, 1)
  assert.match(result.stderr, /LEGAL_HOST_PHONE/)
  assert.doesNotMatch(result.stderr, /LEGAL_HOST_NAME|LEGAL_HOST_ADDRESS/)
})

test('fails naming every unset or blank detail', () => {
  const result = runWithEnv({ LEGAL_HOST_NAME: '  ' })
  assert.equal(result.status, 1)
  for (const variable of Object.keys(complete)) assert.match(result.stderr, new RegExp(variable))
})
