import { mkdir, readdir, readFile, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { composePhoneScreen } from './phone-screen.mjs'

// Copies the app's raw store screens (docs/store/screens/<lang>/, rendered by
// tool/store_screens.sh in the app repo: the phone without its bars, at
// 1080x2070) into public/screens/<locale>/, under the site's names, each composed
// into the Galaxy S26's full screen (1080x2340) with drawn bars (phone-screen.mjs).
//
//   npm run import:screens -- ../caissio

const appRepo = resolve(process.argv[2] ?? '../caissio')
const fontFile = `${appRepo}/assets/fonts/nunito/Nunito-SemiBold.ttf`
const outputDir = resolve('public/screens')

const locales = { fr: 'fr', en: 'en', es: 'es', pt: 'pt-br' }

// App screen -> site screen.
const shots = {
  home: 'home',
  train: 'learn',
  tree: 'tree',
  rep: 'rep',
  stats: 'stats',
  game: 'game',
  endgame: 'endgame',
  weak: 'errors',
  editor: 'editor',
}

for (const [language, locale] of Object.entries(locales)) {
  const target = `${outputDir}/${locale}`
  await rm(target, { recursive: true, force: true })
  await mkdir(target, { recursive: true })
  const source = `${appRepo}/docs/store/screens/${language}`
  const available = new Set(await readdir(source))
  for (const [screen, name] of Object.entries(shots)) {
    if (!available.has(`${screen}.png`)) continue
    await sharp(await composePhoneScreen(await readFile(`${source}/${screen}.png`), { fontFile })).toFile(`${target}/${name}.png`)
    console.log(`${source}/${screen}.png → ${target}/${name}.png`)
  }
  const fan = `${appRepo}/docs/store/themes-${language}.png`
  await sharp(fan).png({ compressionLevel: 9 }).toFile(`${target}/themes.png`)
  console.log(`${fan} → ${target}/themes.png`)
}
