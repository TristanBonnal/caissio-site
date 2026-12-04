// Voice and length rules of the content check (docs/voice.md).

export const TITLE_MAX = 60
export const DESCRIPTION_MAX = 155
// The title template appends the site name to every page title except the home page's.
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

function titleFault(title, templated) {
  const length = [...(templated ? title + TITLE_SUFFIX : title)].length
  if (length <= TITLE_MAX) return []
  return [`title is ${length} characters${templated ? ` with "${TITLE_SUFFIX}"` : ''}, at most ${TITLE_MAX}`]
}

function descriptionFault(description) {
  const length = [...description].length
  return length <= DESCRIPTION_MAX ? [] : [`description is ${length} characters, at most ${DESCRIPTION_MAX}`]
}

export function metaLengthFaults(messages) {
  const faults = []
  for (const [key, value] of messages) {
    if (typeof value !== 'string' || !key.startsWith('meta.')) continue
    if (key.endsWith('Title')) faults.push(...titleFault(value, key !== 'meta.homeTitle').map(fault => `${key}: ${fault}`))
    if (key.endsWith('Description')) faults.push(...descriptionFault(value).map(fault => `${key}: ${fault}`))
  }
  return faults
}

export function articleLengthFaults({ title, description }) {
  return [...titleFault(title, true), ...descriptionFault(description)]
}
