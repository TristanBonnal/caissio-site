// Audience measurement (design D2 and D4 of add-audience-measurement): hits for Matomo's
// HTTP tracking API, sent to the site's own origin, with no identifier. Pure functions, so
// that node --test checks them (scripts/measurement.test.mjs).

export const measurementEndpoint = '/stats/matomo.php'
export const measurementStorageKey = 'caissio:measurement'
const measurementHost = 'caissio.app'
const measurementSiteId = '1'
const playStoreHost = 'play.google.com'

export interface MeasurementSignals {
  hostname: string
  doNotTrack?: string | null
  globalPrivacyControl?: boolean
  storedChoice?: string | null
}

export interface MeasuredPage {
  url: string
  title: string
  referrer?: string
  lang: string
}

/** Do Not Track or Global Privacy Control: the browser asks not to be measured. */
export function browserRefusesMeasurement(signals: Pick<MeasurementSignals, 'doNotTrack' | 'globalPrivacyControl'>) {
  return signals.doNotTrack === '1' || signals.globalPrivacyControl === true
}

export function isMeasurementAllowed(signals: MeasurementSignals) {
  return signals.hostname === measurementHost
    && !browserRefusesMeasurement(signals)
    && signals.storedChoice !== 'off'
}

/** The placement of a Play Store link, from the `utm_campaign` of its install referrer. */
export function playStorePlacement(href: string) {
  let url: URL
  try {
    url = new URL(href)
  }
  catch {
    return undefined
  }
  if (url.hostname !== playStoreHost) return undefined
  const campaign = new URLSearchParams(url.searchParams.get('referrer') ?? '').get('utm_campaign')
  return campaign || undefined
}

function pageAddress(url: string) {
  const address = new URL(url)
  return `${address.origin}${address.pathname}`
}

function referrerOrigin(referrer?: string) {
  if (!referrer) return undefined
  try {
    const address = new URL(referrer)
    return ['http:', 'https:'].includes(address.protocol) ? `${address.origin}/` : undefined
  }
  catch {
    return undefined
  }
}

function hitUrl(parameters: Record<string, string>) {
  const query = new URLSearchParams({ idsite: measurementSiteId, rec: '1', ...parameters, send_image: '0', cookie: '0' })
  return `${measurementEndpoint}?${query.toString()}`
}

export function pageViewHitUrl(page: MeasuredPage) {
  const referrer = referrerOrigin(page.referrer)
  return hitUrl({
    url: pageAddress(page.url),
    action_name: page.title,
    ...(referrer ? { urlref: referrer } : {}),
    lang: page.lang,
  })
}

export function playStorePressHitUrl(page: MeasuredPage, placement: string) {
  return hitUrl({
    url: pageAddress(page.url),
    e_c: 'Play Store',
    e_a: 'press',
    e_n: placement,
    // Matomo's daily visitor hash includes the browser language: the same one as the page view
    // keeps the press in the visit instead of opening a second one
    lang: page.lang,
  })
}
