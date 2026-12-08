// The opening name finder's reading of what a visitor enters, and its lookup in
// public/tools/openings.json (add-free-tools D3). Pure, so that node --test checks it
// (scripts/finder.test.mjs); the page loads it, with chess.js, on the first input only.
import { Chess } from 'chess.js'

export interface OpeningData {
  /** Position key → [ECO code, English name]. */
  names: Record<string, [string, string]>
  /** English name → the app's names in the other site languages. */
  translations: Record<string, Record<string, string>>
  /** Position key → ready-made repertoire key. */
  repertoires: Record<string, string>
}

export type ReadError =
  | { kind: 'empty' }
  | { kind: 'fen' }
  | { kind: 'illegal', moveNumber: number, side: 'white' | 'black', move: string }

export type ReadResult =
  | { ok: true, sans: string[], fens: string[] }
  | { ok: false, error: ReadError }

// The page language's piece letters, read back into English ones. In Spanish R is the king.
const toEnglish: Record<string, Record<string, string>> = {
  'fr': { R: 'K', D: 'Q', T: 'R', F: 'B', C: 'N' },
  'es': { R: 'K', D: 'Q', T: 'R', A: 'B', C: 'N' },
  'pt-br': { R: 'K', D: 'Q', T: 'R', B: 'B', C: 'N' },
  'de': { K: 'K', D: 'Q', T: 'R', L: 'B', S: 'N' },
}

const fenPattern = /^\S+\/\S+\s+[wb]\s+\S+\s+\S+\s+\d+\s+\d+$/
const results = new Set(['1-0', '0-1', '1/2-1/2', '½-½', '*'])

export function positionKey(fen: string) {
  return fen.split(' ').slice(0, 4).join(' ')
}

// The moves of a PGN or a typed line, as typed: tags, comments, variations, numbers, results
// and annotations left out; castling with zeros written with O's.
function tokensOf(input: string) {
  let text = input.replace(/\[[^\]]*\]/g, ' ').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ').replace(/\$\d+/g, ' ')
  let previous
  do {
    previous = text
    text = text.replace(/\([^()]*\)/g, ' ')
  } while (text !== previous)
  return text.split(/\s+/)
    .map(token => token.replace(/^\d+\.+/, '').replace(/[!?]+$/, '').replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O'))
    .filter(token => token && !results.has(token) && token !== 'e.p.')
}

function translate(token: string, letters: Record<string, string>) {
  const piece = letters[token[0]!]
  const head = piece ? piece + token.slice(1) : token
  return head.replace(/=([A-Z])/, (_, letter: string) => `=${letters[letter] ?? letter}`)
}

function replay(tokens: string[], letters: Record<string, string>) {
  const chess = new Chess()
  const sans: string[] = []
  const fens: string[] = []
  for (const [index, token] of tokens.entries()) {
    try {
      sans.push(chess.move(translate(token, letters)).san)
      fens.push(chess.fen())
    }
    catch {
      return { failedAt: index, sans, fens }
    }
  }
  return { failedAt: -1, sans, fens }
}

export function readLine(input: string, locale: string): ReadResult {
  const text = input.trim()
  if (!text) return { ok: false, error: { kind: 'empty' } }
  if (fenPattern.test(text)) {
    try {
      return { ok: true, sans: [], fens: [new Chess(text).fen()] }
    }
    catch {
      return { ok: false, error: { kind: 'fen' } }
    }
  }
  const tokens = tokensOf(text)
  if (!tokens.length) return { ok: false, error: { kind: 'empty' } }
  // The page language's letters first, then English ones; the error comes from the reading
  // that went furthest.
  const readings = [...(toEnglish[locale] ? [toEnglish[locale]] : []), {}].map(letters => replay(tokens, letters))
  const success = readings.find(reading => reading.failedAt === -1)
  if (success) return { ok: true, sans: success.sans, fens: success.fens }
  const failedAt = Math.max(...readings.map(reading => reading.failedAt))
  return {
    ok: false,
    error: { kind: 'illegal', moveNumber: Math.floor(failedAt / 2) + 1, side: failedAt % 2 === 0 ? 'white' : 'black', move: tokens[failedAt]! },
  }
}

export interface Identified {
  name: string | null
  eco: string | null
  /** The app's name in the page language, when it translates this one. */
  localName: string | null
  repertoire: string | null
  /** How many plies in the named position is (0 for a FEN). */
  plies: number
  /** The position the line ends on. */
  fen: string
}

/** The last named position along a line read by readLine, and the deepest one on a repertoire. */
export function identify(result: Extract<ReadResult, { ok: true }>, data: OpeningData, locale: string): Identified {
  const keys = result.fens.map(positionKey)
  const named = keys.findLastIndex(key => data.names[key])
  const onRepertoire = keys.findLastIndex(key => data.repertoires[key])
  const [eco, name] = named === -1 ? [null, null] : data.names[keys[named]!]!
  return {
    name,
    eco,
    localName: name ? data.translations[name]?.[locale] ?? null : null,
    repertoire: onRepertoire === -1 ? null : data.repertoires[keys[onRepertoire]!]!,
    plies: result.sans.length ? named + 1 : 0,
    fen: result.fens.at(-1)!,
  }
}
