const siteHost = 'caissio.app'

// A link to another site (absolute or protocol-relative URL on another host); Markdown
// content opens these in a new tab. Paths, anchors and mailto: links stay in place.
export function isExternalLink(href: string): boolean {
  const match = /^(?:https?:)?\/\/([^/?#:]+)/i.exec(href)
  return match !== null && match[1]!.toLowerCase() !== siteHost
}
