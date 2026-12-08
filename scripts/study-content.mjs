// Checks of a study article (publish-opening-depth-study): every figure of the text comes from
// its aggregates file, every chart block has a title and a finding, and every number of its key
// points is a number of the aggregates (rating bands and years aside).
import { takeawaysOf } from './voice.mjs'

const CHARTS = new Set(['leaving', 'leaverScore', 'openings'])
const NUMBER = {
  'en': { pattern: /\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?/g, group: /,/g, decimal: '.' },
  'fr': { pattern: /\d{1,3}(?:[\u202F\u00A0 ]\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g, group: /[\u202F\u00A0 ]/g, decimal: ',' },
  'es': { pattern: /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g, group: /\./g, decimal: ',' },
  'pt-br': { pattern: /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g, group: /\./g, decimal: ',' },
  'de': { pattern: /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g, group: /\./g, decimal: ',' },
}

const valueAt = (study, path) => path.split('.').reduce((value, part) => (value && typeof value === 'object' ? value[part] : undefined), study)

function numbersOf(value, into = new Set()) {
  if (typeof value === 'number') into.add(value)
  else if (value && typeof value === 'object') for (const item of Object.values(value)) numbersOf(item, into)
  return into
}

const attributes = text => Object.fromEntries([...text.matchAll(/([\w-]+)="([^"]*)"/g)].map(match => [match[1], match[2]]))

/**
 * @param {{ file: string, markdown: string, study: object, locale: string }} article
 * @returns {string[]}
 */
export function studyFaults({ file, markdown, study, locale }) {
  const faults = []
  for (const [, path] of markdown.matchAll(/:study-value\{of="([^"]+)"/g)) {
    const parent = valueAt(study, path.split('.').slice(0, -1).join('.'))
    if (typeof valueAt(study, path) !== 'number' || parent?.tooFew) faults.push(`${file}: no reported number at "${path}" in the study's aggregates`)
  }
  for (const [, raw] of markdown.matchAll(/::study-chart\{([^}]*)\}/g)) {
    const { chart, title, alt } = attributes(raw)
    if (!CHARTS.has(chart)) faults.push(`${file}: unknown study chart "${chart}"`)
    else if (!title?.trim() || !alt?.trim()) faults.push(`${file}: the ${chart} chart needs a title and an alt text stating its finding`)
  }
  const known = numbersOf(study)
  const format = NUMBER[locale] ?? NUMBER.en
  for (const point of takeawaysOf(markdown) ?? []) {
    for (const [token] of point.matchAll(format.pattern)) {
      const value = Number(token.replace(format.group, '').replace(format.decimal, '.'))
      if (Number.isInteger(value) && value >= 1000 && value < 3000) continue
      if (value === 95 || known.has(value)) continue
      faults.push(`${file}: the key point number "${token}" is not in the study's aggregates`)
    }
  }
  return faults
}
