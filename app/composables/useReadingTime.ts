const wordsPerMinute = 220

function collectText(node: unknown): string {
  if (typeof node === 'string') return node
  if (Array.isArray(node)) return node.map(collectText).join(' ')
  if (node && typeof node === 'object' && 'value' in node) return collectText((node as { value: unknown }).value)
  return ''
}

export function readingMinutes(body: unknown) {
  const wordCount = collectText(body).split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(wordCount / wordsPerMinute))
}
