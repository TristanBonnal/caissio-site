// Composes an app screenshot (1080 x 2070, the S26 without its bars) into the S26's full
// screen (1080 x 2340): a status bar above, a gesture area below, each on the screenshot's own
// edge colour (design D1 of frame-phones-as-s26). Positions measured on the phone (SM-S942B).
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'

export const phoneScreen = { width: 1080, height: 2340, statusBar: 115, gestureArea: 155 }

const inks = { onLight: '#0F3040', onDark: '#F6E9DF' }

function relativeLuminance(hex) {
  const channels = [1, 3, 5].map((start) => {
    const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

// Icons and the handle: ink on a light edge, cream on a dark one.
export function barInk(edgeHex) {
  return relativeLuminance(edgeHex) > 0.4 ? inks.onLight : inks.onDark
}

// The most frequent colour of one row of the screenshot.
async function edgeColour(image, row) {
  const { data, info } = await sharp(image).extract({ left: 0, top: row, width: phoneScreen.width, height: 1 }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const counts = new Map()
  for (let index = 0; index < info.width * 3; index += 3) {
    const hex = `#${[0, 1, 2].map(channel => data[index + channel].toString(16).padStart(2, '0')).join('').toUpperCase()}`
    counts.set(hex, (counts.get(hex) ?? 0) + 1)
  }
  return [...counts].sort((a, b) => b[1] - a[1])[0][0]
}

function statusBarSvg(background, ink) {
  const { width, statusBar } = phoneScreen
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${statusBar}">
    <rect width="${width}" height="${statusBar}" fill="${background}"/>
    <text x="40" y="78" font-family="Nunito" font-weight="600" font-size="42" fill="${ink}">9:41</text>
    <circle cx="540" cy="56" r="22" fill="#0B1418"/>
    <circle cx="540" cy="56" r="22" fill="none" stroke="#24313A" stroke-width="3"/>
    <g fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round">
      <path d="M842 54a40 40 0 0 1 52 0"/>
      <path d="M851 65a26 26 0 0 1 34 0"/>
    </g>
    <circle cx="868" cy="77" r="5" fill="${ink}"/>
    <g fill="${ink}">
      <rect x="908" y="70" width="7" height="11" rx="2"/>
      <rect x="919" y="62" width="7" height="19" rx="2"/>
      <rect x="930" y="54" width="7" height="27" rx="2"/>
      <rect x="941" y="46" width="7" height="35" rx="2"/>
    </g>
    <rect x="964" y="46" width="64" height="34" rx="10" fill="none" stroke="${ink}" stroke-width="4"/>
    <rect x="971" y="53" width="46" height="20" rx="5" fill="${ink}"/>
    <rect x="1031" y="57" width="5" height="12" rx="2" fill="${ink}"/>
  </svg>`
}

function gestureAreaSvg(background, ink) {
  const { width, gestureArea } = phoneScreen
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${gestureArea}">
    <rect width="${width}" height="${gestureArea}" fill="${background}"/>
    <rect x="440" y="111" width="200" height="12" rx="6" fill="${ink}" opacity="0.85"/>
  </svg>`
}

function renderSvg(svg, fontFile) {
  const font = fontFile ? { fontFiles: [fontFile], loadSystemFonts: false, defaultFontFamily: 'Nunito' } : { loadSystemFonts: true }
  return new Resvg(svg, { font }).render().asPng()
}

// fontFile: Nunito's TTF (the app repo bundles it); without it, a system font draws the time.
export async function composePhoneScreen(screenshot, { fontFile } = {}) {
  const { width, height, statusBar, gestureArea } = phoneScreen
  const top = await edgeColour(screenshot, 0)
  const bottom = await edgeColour(screenshot, height - statusBar - gestureArea - 1)
  return sharp({ create: { width, height, channels: 3, background: top } })
    .composite([
      { input: renderSvg(statusBarSvg(top, barInk(top)), fontFile), top: 0, left: 0 },
      { input: screenshot, top: statusBar, left: 0 },
      { input: renderSvg(gestureAreaSvg(bottom, barInk(bottom)), fontFile), top: height - gestureArea, left: 0 },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer()
}
