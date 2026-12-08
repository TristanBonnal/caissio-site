// Draws public/favicon.ico from public/favicon.svg at 16, 32 and 48 px, as an ICO container
// holding PNG images (seo-audit-fixes, design D3). Run it again only when the SVG changes.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { Resvg } from '@resvg/resvg-js'

export const FAVICON_SIZES = [16, 32, 48]
const ICONDIR_BYTES = 6
const ICONDIRENTRY_BYTES = 16

export function icoFromPngs(images) {
  const header = Buffer.alloc(ICONDIR_BYTES + ICONDIRENTRY_BYTES * images.length)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, png }, index) => {
    const entry = ICONDIR_BYTES + ICONDIRENTRY_BYTES * index
    header.writeUInt8(size >= 256 ? 0 : size, entry)
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1)
    header.writeUInt8(0, entry + 2)
    header.writeUInt8(0, entry + 3)
    header.writeUInt16LE(1, entry + 4)
    header.writeUInt16LE(32, entry + 6)
    header.writeUInt32LE(png.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += png.length
  })
  return Buffer.concat([header, ...images.map(image => image.png)])
}

export function renderPng(svg, size) {
  return new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng()
}

async function main() {
  const publicDirectory = fileURLToPath(new URL('../public/', import.meta.url))
  const svg = await readFile(`${publicDirectory}favicon.svg`, 'utf8')
  const ico = icoFromPngs(FAVICON_SIZES.map(size => ({ size, png: renderPng(svg, size) })))
  await writeFile(`${publicDirectory}favicon.ico`, ico)
  console.log(`favicon.ico written: ${FAVICON_SIZES.join(', ')} px, ${ico.length} bytes.`)
}

if (import.meta.main) await main()
