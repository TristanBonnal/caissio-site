import { test } from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { barInk, composePhoneScreen, phoneScreen } from './phone-screen.mjs'

// A fake app screenshot (1080 x 2070): light top row, dark bottom row, a mid-grey body.
async function fakeScreenshot({ top = '#FDF9F5', bottom = '#1D4558' } = {}) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="2070">
    <rect width="1080" height="2070" fill="#808080"/>
    <rect width="1080" height="4" fill="${top}"/>
    <rect y="2066" width="1080" height="4" fill="${bottom}"/>
  </svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

async function pixel(image, x, y) {
  const { data, info } = await sharp(image).raw().toBuffer({ resolveWithObject: true })
  const index = (y * info.width + x) * info.channels
  return `#${[0, 1, 2].map(channel => data[index + channel].toString(16).padStart(2, '0')).join('').toUpperCase()}`
}

test('the S26 screen measures 1080 x 2340 with a 115 px status bar', () => {
  assert.deepEqual(phoneScreen, { width: 1080, height: 2340, statusBar: 115, gestureArea: 155 })
})

test('bar ink is dark on a light edge and light on a dark edge', () => {
  assert.equal(barInk('#FDF9F5'), '#0F3040')
  assert.equal(barInk('#F3DDD0'), '#0F3040')
  assert.equal(barInk('#1D4558'), '#F6E9DF')
  assert.equal(barInk('#0B2230'), '#F6E9DF')
})

test('composes the screenshot between a status bar and a gesture area on its edge colours', async () => {
  const composed = await composePhoneScreen(await fakeScreenshot())
  const { width, height } = await sharp(composed).metadata()
  assert.deepEqual({ width, height }, { width: 1080, height: 2340 })
  assert.equal(await pixel(composed, 300, 10), '#FDF9F5', 'status bar on the top edge colour')
  assert.equal(await pixel(composed, 20, 2330), '#1D4558', 'gesture area on the bottom edge colour')
  assert.equal(await pixel(composed, 540, 115 + 1000), '#808080', 'screenshot starts under the status bar')
})

test('draws the camera, the time and the handle in the bars', async () => {
  const composed = await composePhoneScreen(await fakeScreenshot())
  assert.notEqual(await pixel(composed, 540, 56), '#FDF9F5', 'camera at the top centre')
  assert.notEqual(await pixel(composed, 540, 2302), '#1D4558', 'gesture handle at the bottom centre')
})
