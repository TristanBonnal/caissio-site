// The x-default rule of the seo spec (seo-foundations, design D2): a page's x-default is its
// English version when one exists, its French version otherwise. Shared by the head plugin,
// the sitemap hook and scripts/check-seo.mjs.

export interface Alternate {
  hreflang: string
  href: string
}

export function xDefaultHref(alternates: readonly Alternate[]): string | undefined {
  const hrefOf = (hreflang: string) => alternates.find(link => link.hreflang === hreflang)?.href
  return hrefOf('en') ?? hrefOf('fr')
}

// The alternates with their x-default pointing where the rule says, added when missing.
// Without an English or a French version, they are left as they are.
export function withXDefault<T extends Alternate>(alternates: readonly T[]): T[] {
  const target = xDefaultHref(alternates)
  if (!target) return [...alternates]
  const hasXDefault = alternates.some(link => link.hreflang === 'x-default')
  const updated = alternates.map(link => (link.hreflang === 'x-default' ? { ...link, href: target } : link))
  return hasXDefault ? updated : [...updated, { hreflang: 'x-default', href: target } as T]
}

// The hreflang alternates a rendered page declares in its head.
export function alternatesInHtml(html: string): Alternate[] {
  const head = html.split(/<\/head>/i)[0] ?? ''
  return (head.match(/<link\b[^>]*>/gi) ?? []).flatMap((tag) => {
    const attribute = (name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1]
    const hreflang = attribute('hreflang')
    const href = attribute('href')
    return attribute('rel') === 'alternate' && hreflang && href ? [{ hreflang, href }] : []
  })
}
