import { mkdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'

const appRepo = resolve(process.argv[2] ?? '../caissio')
const outputDir = resolve('public/screens')

const singleShot = { left: 140, top: 340, width: 800, height: 1533 }
const themesFan = { left: 0, top: 360, width: 1080, height: 940 }

const shots = [
  ['home', singleShot],
  ['learn', singleShot],
  ['tree', singleShot],
  ['rep', singleShot],
  ['stats', singleShot],
  ['game', singleShot],
  ['themes', themesFan],
]

for (const locale of ['fr', 'en']) {
  await mkdir(`${outputDir}/${locale}`, { recursive: true })
  for (const [index, [name, area]] of shots.entries()) {
    const source = `${appRepo}/docs/store/${locale}-${index + 1}.png`
    const target = `${outputDir}/${locale}/${name}.png`
    await sharp(source).extract(area).png({ compressionLevel: 9 }).toFile(target)
    console.log(`${source} → ${target}`)
  }
}
