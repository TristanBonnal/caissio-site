// Voice and length rules of the content check (docs/voice.md).

export const TITLE_MAX = 60
export const DESCRIPTION_MAX = 155
// The title template appends the site name to every page title, the home page's included.
export const TITLE_SUFFIX = ' | Caïssio'

function normalize(text) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').replace(/[’ʼ]/g, '\'').toLowerCase()
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function avoidedPhrases(text, phrases) {
  const haystack = normalize(text)
  return phrases.filter(phrase =>
    new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(normalize(phrase))}(?![\\p{L}\\p{N}])`, 'u').test(haystack))
}

// Legal notice and privacy policy stay factual, alt texts stay descriptive: the voice rules skip them.
export function isVoiceChecked(key) {
  return !/^(legal|privacy)\.|^meta\.(legal|privacy)|(\.alt|Alt)$/.test(key)
}

function titleFault(title) {
  const length = [...title + TITLE_SUFFIX].length
  return length <= TITLE_MAX ? [] : [`title is ${length} characters with "${TITLE_SUFFIX}", at most ${TITLE_MAX}`]
}

function descriptionFault(description) {
  const length = [...description].length
  return length <= DESCRIPTION_MAX ? [] : [`description is ${length} characters, at most ${DESCRIPTION_MAX}`]
}

export function metaLengthFaults(messages) {
  const faults = []
  for (const [key, value] of messages) {
    if (typeof value !== 'string' || !key.startsWith('meta.')) continue
    if (key.endsWith('Title')) faults.push(...titleFault(value).map(fault => `${key}: ${fault}`))
    if (key.endsWith('Description')) faults.push(...descriptionFault(value).map(fault => `${key}: ${fault}`))
  }
  return faults
}

export function articleLengthFaults({ title, description }) {
  return [...titleFault(title), ...descriptionFault(description)]
}

export const TAKEAWAYS_MIN = 3
export const TAKEAWAYS_MAX = 5
export const TAKEAWAY_MAX = 160

function yamlScalar(raw) {
  const value = raw.trim()
  if (value.startsWith('"')) return JSON.parse(value)
  if (value.startsWith('\'')) return value.slice(1, -1).replace(/''/g, '\'')
  return value
}

// The key points (`takeaways`) of an article's front matter, a block list of strings.
export function takeawaysOf(markdown) {
  const frontmatter = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
  const block = frontmatter.match(/^takeaways:[ \t]*\r?\n((?:[ \t]+-.*(?:\r?\n|$))+)/m)?.[1]
  if (!block) return undefined
  return block.split(/\r?\n/).filter(line => line.trim()).map(line => yamlScalar(line.replace(/^\s*-\s*/, '')))
}

export function takeawaysFaults(takeaways) {
  if (!takeaways) return [`no key points (takeaways), ${TAKEAWAYS_MIN} to ${TAKEAWAYS_MAX} expected`]
  const faults = []
  if (takeaways.length < TAKEAWAYS_MIN || takeaways.length > TAKEAWAYS_MAX) {
    faults.push(`${takeaways.length} key points, ${TAKEAWAYS_MIN} to ${TAKEAWAYS_MAX} expected`)
  }
  takeaways.forEach((point, index) => {
    const length = [...point].length
    if (length > TAKEAWAY_MAX) faults.push(`key point ${index + 1} is ${length} characters, at most ${TAKEAWAY_MAX}`)
  })
  return faults
}
