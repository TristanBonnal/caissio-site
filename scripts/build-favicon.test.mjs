import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { FAVICON_SIZES, icoFromPngs, renderPng } from './build-favicon.mjs'

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A])

function readIcoEntries(ico) {
  assert.deepEqual([...ico.subarray(0, 4)], [0, 0, 1, 0])
  return Array.from({ length: ico.readUInt16LE(4) }, (_, index) => {
    const entry = 6 + 16 * index
    const length = ico.readUInt32LE(entry + 8)
    const offset = ico.readUInt32LE(entry + 12)
    return { width: ico.readUInt8(entry), height: ico.readUInt8(entry + 1), data: ico.subarray(offset, offset + length) }
  })
}

test('writes an ICO whose entries point to their PNG images', () => {
  const images = [{ size: 16, png: Buffer.concat([PNG_SIGNATURE, Buffer.from('a')]) }, { size: 48, png: Buffer.concat([PNG_SIGNATURE, Buffer.from('bc')]) }]
  const entries = readIcoEntries(icoFromPngs(images))
  assert.deepEqual(entries.map(entry => [entry.width, entry.height]), [[16, 16], [48, 48]])
  assert.deepEqual(entries.map(entry => entry.data), images.map(image => image.png))
})

test('draws the site icon at 16, 32 and 48 px as PNG images', async () => {
  const svg = await readFile(new URL('../public/favicon.svg', import.meta.url), 'utf8')
  const entries = readIcoEntries(icoFromPngs(FAVICON_SIZES.map(size => ({ size, png: renderPng(svg, size) }))))
  assert.deepEqual(entries.map(entry => entry.width), [16, 32, 48])
  assert.equal(Math.max(...entries.map(entry => entry.height)), 48)
  for (const entry of entries) {
    assert.deepEqual(entry.data.subarray(0, 8), PNG_SIGNATURE)
    assert.equal(entry.data.readUInt32BE(16), entry.width)
  }
})
