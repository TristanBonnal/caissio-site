import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  isMeasurementAllowed,
  browserRefusesMeasurement,
  playStorePlacement,
  pageViewHitUrl,
  playStorePressHitUrl,
} from '../app/utils/measurement.ts'

const production = { hostname: 'caissio.app' }
const page = {
  url: 'https://caissio.app/en/blog/?utm_source=x#faq',
  title: 'Caïssio blog',
  referrer: 'https://www.google.com/',
  lang: 'en',
}

function params(hitUrl) {
  const [path, query] = hitUrl.split('?')
  return { path, query: new URLSearchParams(query) }
}

function playLink(placement) {
  const referrer = new URLSearchParams({ utm_source: 'caissio.app', utm_medium: 'site', utm_campaign: placement })
  return `https://play.google.com/store/apps/details?${new URLSearchParams({ id: 'fr.tristan.caissio', hl: 'en', referrer })}`
}

test('measures on caissio.app when nothing refuses it', () => {
  assert.equal(isMeasurementAllowed(production), true)
  assert.equal(isMeasurementAllowed({ ...production, doNotTrack: '0', globalPrivacyControl: false, storedChoice: null }), true)
})

test('sends nothing from any other host', () => {
  for (const hostname of ['localhost', '127.0.0.1', 'www.caissio.app', 'caissio.app.example.com', 'tristanbonnal.github.io']) {
    assert.equal(isMeasurementAllowed({ hostname }), false, hostname)
  }
})

test('sends nothing with Do Not Track or Global Privacy Control', () => {
  assert.equal(isMeasurementAllowed({ ...production, doNotTrack: '1' }), false)
  assert.equal(isMeasurementAllowed({ ...production, globalPrivacyControl: true }), false)
  assert.equal(browserRefusesMeasurement({ doNotTrack: '1' }), true)
  assert.equal(browserRefusesMeasurement({ globalPrivacyControl: true }), true)
  assert.equal(browserRefusesMeasurement({ doNotTrack: 'unspecified', globalPrivacyControl: false }), false)
})

test('sends nothing once the visitor turned it off', () => {
  assert.equal(isMeasurementAllowed({ ...production, storedChoice: 'off' }), false)
})

test('reads the placement of a Play Store link from its campaign', () => {
  assert.equal(playStorePlacement(playLink('hero')), 'hero')
  assert.equal(playStorePlacement(playLink('blog-learn-an-opening')), 'blog-learn-an-opening')
})

test('ignores links that are not Play Store links with a campaign', () => {
  assert.equal(playStorePlacement('https://caissio.app/en/'), undefined)
  assert.equal(playStorePlacement('https://play.google.com/store/apps/details?id=fr.tristan.caissio'), undefined)
  assert.equal(playStorePlacement('https://play.google.com.example.com/store?referrer=utm_campaign%3Dhero'), undefined)
  assert.equal(playStorePlacement('not a url'), undefined)
})

test('a page view carries path, title, referrer and language, and no identifier or screen size', () => {
  const { path, query } = params(pageViewHitUrl(page))
  assert.equal(path, '/stats/matomo.php')
  assert.equal(query.get('idsite'), '1')
  assert.equal(query.get('rec'), '1')
  assert.equal(query.get('url'), 'https://caissio.app/en/blog/')
  assert.equal(query.get('action_name'), 'Caïssio blog')
  assert.equal(query.get('urlref'), 'https://www.google.com/')
  assert.equal(query.get('lang'), 'en')
  assert.equal(query.get('send_image'), '0')
  assert.equal(query.get('cookie'), '0')
  for (const key of ['_id', 'cid', 'uid', '_idts', 'e_c', 'res']) assert.equal(query.has(key), false, key)
})

test('a referrer is cut to its origin, as the CNIL grid asks', () => {
  const { query } = params(pageViewHitUrl({ ...page, referrer: 'https://news.example.org/forum/thread?id=42&utm_campaign=spring#reply' }))
  assert.equal(query.get('urlref'), 'https://news.example.org/')
})

test('a referrer that is not a web address is not sent', () => {
  const { query } = params(pageViewHitUrl({ ...page, referrer: 'android-app://com.google.android.gm/' }))
  assert.equal(query.has('urlref'), false)
})

test('a page view without referrer sends none', () => {
  const { query } = params(pageViewHitUrl({ ...page, referrer: '' }))
  assert.equal(query.has('urlref'), false)
})

test('a press is one Play Store event named after its placement', () => {
  const { path, query } = params(playStorePressHitUrl(page, 'hero'))
  assert.equal(path, '/stats/matomo.php')
  assert.equal(query.get('url'), 'https://caissio.app/en/blog/')
  assert.equal(query.get('e_c'), 'Play Store')
  assert.equal(query.get('e_a'), 'press')
  assert.equal(query.get('e_n'), 'hero')
  for (const key of ['_id', 'action_name', 'urlref']) assert.equal(query.has(key), false, key)
})

test('a press carries the page view\'s language, so Matomo counts it in the same visit', () => {
  const view = params(pageViewHitUrl(page)).query
  const press = params(playStorePressHitUrl(page, 'hero')).query
  assert.equal(press.get('lang'), 'en')
  assert.equal(press.get('lang'), view.get('lang'))
})

test('a tool page is recorded without the answers its query holds (add-free-tools D6)', () => {
  const tool = { url: 'https://caissio.app/en/tools/which-chess-opening-to-play/?a=e4.sharp.3h.1600.rapid.solid.classical', title: 'Quiz', lang: 'en' }
  assert.equal(params(pageViewHitUrl(tool)).query.get('url'), 'https://caissio.app/en/tools/which-chess-opening-to-play/')
  assert.equal(params(playStorePressHitUrl(tool, 'tool-quiz')).query.get('url'), 'https://caissio.app/en/tools/which-chess-opening-to-play/')
  assert.doesNotMatch(pageViewHitUrl(tool), /e4\.sharp/)
})
