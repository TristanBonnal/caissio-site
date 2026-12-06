// Content rules of the tool pages (add-free-tools, spec "Tool page"), run by check:content.
import { writtenWords } from './opening-content.mjs'
import { articleLengthFaults } from './voice.mjs'

export const TOOL_WORDS_MIN = 300
export const TOOL_WORDS_MAX = 600
export const TOOL_QUESTIONS_MIN = 3
export const TOOL_QUESTIONS_MAX = 5

function frontmatterOf(markdown) {
  return markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
}

function field(markdown, name) {
  const match = frontmatterOf(markdown).match(new RegExp(`^${name}:[ \\t]*(.+)$`, 'm'))
  if (!match) return ''
  const raw = match[1].trim()
  return raw.startsWith('"') ? JSON.parse(raw) : raw.replace(/^'(.*)'$/, '$1')
}

export function toolFaults(file, markdown) {
  const faults = articleLengthFaults({ title: field(markdown, 'title'), description: field(markdown, 'description') })
    .map(fault => `${file}: ${fault}`)
  const words = writtenWords(markdown)
  if (words < TOOL_WORDS_MIN || words > TOOL_WORDS_MAX) {
    faults.push(`${file}: ${words} words of explanation, ${TOOL_WORDS_MIN} to ${TOOL_WORDS_MAX} expected`)
  }
  const questions = (frontmatterOf(markdown).match(/^[ \t]+- q:/gm) ?? []).length
  if (questions < TOOL_QUESTIONS_MIN || questions > TOOL_QUESTIONS_MAX) {
    faults.push(`${file}: ${questions} questions, ${TOOL_QUESTIONS_MIN} to ${TOOL_QUESTIONS_MAX} expected`)
  }
  return faults
}

/** [present]: the tool keys whose page exists, by locale. */
export function toolsCoverageFaults(present, locales, tools) {
  return locales.flatMap(locale => tools
    .filter(tool => !(present[locale] ?? []).includes(tool))
    .map(tool => `content/tools/${locale}/${tool}.md: missing, the ${tool} tool has no page in ${locale}`))
}
