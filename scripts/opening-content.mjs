// Content rules of the opening pages (add-opening-pages D2, D7), run by check:content.
export const OPENING_WORDS_MIN = 800
export const OPENING_WORDS_MAX = 1500
export const HUB_INTRO_WORDS_MIN = 150
export const HUB_INTRO_WORDS_MAX = 300

const blockPattern = /^::opening-chapter\{id="([^"]+)"\}\s*$/gm

function frontmatterOf(markdown) {
  return markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
}

function bodyOf(markdown) {
  return markdown.replace(/^---\r?\n[\s\S]*?\r?\n---/, '')
}

function scalar(raw) {
  const value = raw.trim()
  if (value.startsWith('"')) return JSON.parse(value)
  return value.replace(/^'(.*)'$/, '$1')
}

function field(markdown, name) {
  const match = frontmatterOf(markdown).match(new RegExp(`^${name}:[ \\t]*(.+)$`, 'm'))
  return match ? scalar(match[1]) : undefined
}

function list(markdown, name) {
  const block = frontmatterOf(markdown).match(new RegExp(`^${name}:[ \\t]*\\r?\\n((?:[ \\t]+-.*(?:\\r?\\n|$))+)`, 'm'))?.[1]
  return block ? block.split(/\r?\n/).filter(line => line.trim()).map(line => scalar(line.replace(/^\s*-\s*/, ''))) : []
}

// The words of the body a writer wrote: block markers, front matter and link targets left out.
export function writtenWords(markdown) {
  const text = bodyOf(markdown)
    .replace(blockPattern, ' ')
    .replace(/^::opening-figures[ \t]*$/gm, ' ')
    .replace(/^::\s*$/gm, ' ')
    .replace(/\]\([^)]*\)/g, ']')
  return text.split(/\s+/).filter(token => /[\p{L}\p{N}]/u.test(token)).length
}

export function openingFaults({ file, markdown, starters, keys }) {
  const faults = []
  const key = field(markdown, 'key')
  const repertoire = starters.repertoires.find(candidate => candidate.key === key)
  if (!repertoire) {
    faults.push(`${file}: no ready-made repertoire "${key}" in app/data/starters.json`)
  }
  else {
    const imported = repertoire.chapters.map(chapter => chapter.key)
    const written = [...bodyOf(markdown).matchAll(blockPattern)].map(match => match[1])
    for (const chapter of imported.filter(name => !written.includes(name))) {
      faults.push(`${file}: chapter "${chapter}" of ${key} is missing its ::opening-chapter block`)
    }
    for (const chapter of written.filter(name => !imported.includes(name))) {
      faults.push(`${file}: block "${chapter}" matches no chapter of ${key} in the app`)
    }
    const shared = written.filter(name => imported.includes(name))
    if (shared.join() !== imported.filter(name => written.includes(name)).join()) {
      faults.push(`${file}: chapter blocks out of the app order (${imported.join(', ')})`)
    }
  }
  for (const related of list(markdown, 'related').filter(item => !keys.has(item))) {
    faults.push(`${file}: related key "${related}" is not a ready-made repertoire`)
  }
  const count = writtenWords(markdown)
  if (count < OPENING_WORDS_MIN || count > OPENING_WORDS_MAX) {
    faults.push(`${file}: ${count} words of written text, ${OPENING_WORDS_MIN} to ${OPENING_WORDS_MAX} expected`)
  }
  return faults
}

export function hubIntroFaults(file, markdown) {
  const count = writtenWords(markdown)
  return count < HUB_INTRO_WORDS_MIN || count > HUB_INTRO_WORDS_MAX
    ? [`${file}: ${count} words of introduction, ${HUB_INTRO_WORDS_MIN} to ${HUB_INTRO_WORDS_MAX} expected`]
    : []
}
