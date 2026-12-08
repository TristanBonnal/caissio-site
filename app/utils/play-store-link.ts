// Download links to Google Play. Pure, so that node --test checks it (scripts/play-store-link.test.mjs).

const playStoreLanguages: Record<string, string> = {
  'fr': 'fr',
  'en': 'en',
  'es': 'es',
  'pt-br': 'pt-BR',
  'de': 'de',
}

export interface PlayStoreTarget {
  packageName: string
  /** Temporary: send visitors to the open testing opt-in page until the production release is approved. */
  openTesting: boolean
}

// content: the key, or the keys, of the ready-made repertoires a call to action is about, which
// the app reads from the install referrer to suggest them (add-opening-pages D6, add-free-tools D7).
export function playStoreLink(target: PlayStoreTarget, locale: string, placement: string, content?: string | readonly string[]) {
  const keys = typeof content === 'string' ? content : content?.join(',')
  const referrer = new URLSearchParams({
    utm_source: 'caissio.app',
    utm_medium: 'site',
    utm_campaign: placement,
    ...(keys ? { utm_content: keys } : {}),
  }).toString()
  const hl = playStoreLanguages[locale] ?? 'en'
  if (target.openTesting) {
    const query = new URLSearchParams({ hl, referrer })
    return `https://play.google.com/apps/testing/${target.packageName}?${query.toString()}`
  }
  const query = new URLSearchParams({ id: target.packageName, hl, referrer })
  return `https://play.google.com/store/apps/details?${query.toString()}`
}
