// Checks of an opening page's figures block (opening-study-data D6), run by check:content: one
// ::opening-figures block after the last chapter, 2 to 3 sentences of 40 to 100 words, and
// numbers read from the study's aggregates, for this page's repertoire only.
export const FIGURES_SENTENCES_MIN = 2
export const FIGURES_SENTENCES_MAX = 3
export const FIGURES_WORDS_MIN = 40
export const FIGURES_WORDS_MAX = 100

const blockPattern = /^::opening-figures[ \t]*\r?\n([\s\S]*?)^::[ \t]*$/gm
const valueAt = (study, path) => path.split('.').reduce((value, part) => (value && typeof value === 'object' ? value[part] : undefined), study)

/** The written text of a figures block: each number one word, link targets left out. */
function proseOf(block) {
  return block
    .replace(/:study-value\{[^}]*\}/g, '7')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[[\]*_]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * @param {{ file: string, markdown: string, key: string, study: object }} page
 * @returns {string[]}
 */
export function openingFiguresFaults({ file, markdown, key, study }) {
  const body = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---/, '')
  const blocks = [...body.matchAll(blockPattern)]
  if (blocks.length === 0) return [`${file}: no ::opening-figures block`]
  if (blocks.length > 1) return [`${file}: ${blocks.length} ::opening-figures blocks, 1 expected`]
  const faults = []
  const [block] = blocks
  const lastChapter = [...body.matchAll(/^::opening-chapter\{/gm)].at(-1)
  if (lastChapter && lastChapter.index > block.index) faults.push(`${file}: the ::opening-figures block comes before the last chapter`)

  const prose = proseOf(block[1])
  const sentences = prose.split(/(?<=[.!?])\s+(?=\S)/).filter(sentence => /[\p{L}\p{N}]/u.test(sentence)).length
  if (sentences < FIGURES_SENTENCES_MIN || sentences > FIGURES_SENTENCES_MAX) {
    faults.push(`${file}: ${sentences} sentences, ${FIGURES_SENTENCES_MIN} to ${FIGURES_SENTENCES_MAX} expected in the figures block`)
  }
  const words = prose.split(' ').filter(token => /[\p{L}\p{N}]/u.test(token)).length
  if (words < FIGURES_WORDS_MIN || words > FIGURES_WORDS_MAX) {
    faults.push(`${file}: ${words} words, ${FIGURES_WORDS_MIN} to ${FIGURES_WORDS_MAX} expected in the figures block`)
  }

  for (const [, path] of block[1].matchAll(/:study-value\{of="([^"]+)"/g)) {
    if (path.startsWith('repertoires.') && !path.startsWith(`repertoires.${key}.`)) {
      faults.push(`${file}: "${path}" belongs to another repertoire than ${key}`)
      continue
    }
    const parent = valueAt(study, path.split('.').slice(0, -1).join('.'))
    if (typeof valueAt(study, path) !== 'number' || parent?.tooFew) faults.push(`${file}: no reported number at "${path}" in the study's aggregates`)
  }
  return faults
}
