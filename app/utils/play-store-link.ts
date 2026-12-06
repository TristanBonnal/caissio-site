// Download links to Google Play. Pure, so that node --test checks it (scripts/play-store-link.test.mjs).

const playStoreLanguages: Record<string, string> = {
  'fr': 'fr',
  'en': 'en',
  'es': 'es',
  'pt-br': 'pt-BR',
}

export interface PlayStoreTarget {
  packageName: string
  /** Temporary: send visitors to the open testing opt-in page until the production release is approved. */
  openTesting: boolean
}

// content: the key of the ready-made repertoire a call to action is about, which the app reads
// from the install referrer to suggest it (add-opening-pages D6).
export function playStoreLink(target: PlayStoreTarget, locale: string, placement: string, content?: string) {
  const referrer = new URLSearchParams({
    utm_source: 'caissio.app',
    utm_medium: 'site',
    utm_campaign: placement,
    ...(content ? { utm_content: content } : {}),
  }).toString()
  const hl = playStoreLanguages[locale] ?? 'en'
  if (target.openTesting) {
    const query = new URLSearchParams({ hl, referrer })
    return `https://play.google.com/apps/testing/${target.packageName}?${query.toString()}`
  }
  const query = new URLSearchParams({ id: target.packageName, hl, referrer })
  return `https://play.google.com/store/apps/details?${query.toString()}`
}
