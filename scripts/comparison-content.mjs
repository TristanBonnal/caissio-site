// The app comparison's facts (prices, plans) change on the publishers' side: warn, without failing the build,
// when they were last checked more than 180 days ago (change add-app-comparison).

export const comparisonKey = 'app-comparison'
export const maxFactAgeDays = 180

function field(markdown, name) {
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
  return frontmatter.match(new RegExp(`^${name}:\\s*["']?([^"'\\r\\n]+)["']?\\s*$`, 'm'))?.[1].trim() ?? ''
}

/** A warning naming the file when its comparison facts are stale, otherwise null. */
export function staleComparisonWarning({ file, markdown, today = new Date() }) {
  if (field(markdown, 'translationKey') !== comparisonKey) return null
  const checked = field(markdown, 'updated') || field(markdown, 'date')
  const age = Math.floor((today.getTime() - Date.parse(`${checked}T00:00:00Z`)) / 86_400_000)
  if (!(age > maxFactAgeDays)) return null
  return `${file}: comparison facts last checked ${checked}, ${age} days ago (over ${maxFactAgeDays}): re-check them (docs/app-comparison-sources.md) and update the date`
}
