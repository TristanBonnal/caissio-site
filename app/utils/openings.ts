// The app's ready-made repertoires (app/data/starters.json, from npm run import:starters) as
// the openings hub and pages show them in one language. Pure, so that node --test checks it
// (scripts/openings.test.mjs).
import { definingMoves } from './defining-moves.ts'
import { formatLine } from './notation.ts'

type Texts = Record<string, string>

interface StarterMove {
  san: string
  note?: string
}

interface StarterChapter {
  key: string
  name: Texts
  moves: StarterMove[]
  sideLines: { parent: number | null, ply: number, moves: StarterMove[] }[]
  diagram: { ply: number, fen: string, src: string }
}

interface StarterRepertoire {
  key: string
  side: 'white' | 'black'
  name: Texts
  idea: Texts
  diagram: { ply: number, fen: string, src: string, thumbnail: string }
  chapters: StarterChapter[]
}

export interface Starters {
  labels: Record<'repertoiresTitle' | 'startersAction' | 'startersTitle', Texts>
  notes: Record<string, Texts>
  repertoires: StarterRepertoire[]
}

export interface HubEntry {
  key: string
  side: 'white' | 'black'
  name: string
  idea: string
  chapterCount: number
  thumbnail: string
  /** The moves to the diagram's position, in the page notation: "1.e4 c6" (seo-crawl-fixes D3). */
  diagramLine: string
}

export interface OpeningChapter {
  key: string
  name: string
  mainLine: string
  notes: { move: string, text: string }[]
  sideLines: string[]
  diagram: { src: string, move: string | null, toMove: 'white' | 'black' }
}

export interface Opening {
  key: string
  side: 'white' | 'black'
  name: string
  idea: string
  chapters: OpeningChapter[]
}

export function hubEntries(starters: Starters, locale: string): HubEntry[] {
  return starters.repertoires.map(repertoire => ({
    key: repertoire.key,
    side: repertoire.side,
    name: repertoire.name[locale]!,
    idea: repertoire.idea[locale]!,
    chapterCount: repertoire.chapters.length,
    thumbnail: repertoire.diagram.thumbnail,
    diagramLine: formatLine((definingMoves[repertoire.key] ?? '').split(' ').filter(Boolean), { locale }),
  }))
}

function localizeChapter(chapter: StarterChapter, notes: Starters['notes'], locale: string): OpeningChapter {
  const lines = [{ ply: 0, moves: chapter.moves }, ...chapter.sideLines]
  // Each note once, where it first appears: main line first, then side lines.
  const seen = new Set<string>()
  const chapterNotes = lines.flatMap(({ ply, moves }) => moves.flatMap((move, index) => {
    if (!move.note || seen.has(move.note)) return []
    seen.add(move.note)
    return [{ move: formatLine([move.san], { locale, startPly: ply + index }), text: notes[move.note]![locale]! }]
  }))
  const { ply, fen, src } = chapter.diagram
  return {
    key: chapter.key,
    name: chapter.name[locale]!,
    mainLine: formatLine(chapter.moves.map(move => move.san), { locale }),
    notes: chapterNotes,
    sideLines: chapter.sideLines.map(line => formatLine(line.moves.map(move => move.san), { locale, startPly: line.ply })),
    diagram: {
      src,
      move: ply > 0 ? formatLine([chapter.moves[ply - 1]!.san], { locale, startPly: ply - 1 }) : null,
      toMove: fen.split(' ')[1] === 'b' ? 'black' : 'white',
    },
  }
}

export function localizeRepertoire(starters: Starters, key: string, locale: string): Opening {
  const repertoire = starters.repertoires.find(candidate => candidate.key === key)
  if (!repertoire) throw new Error(`No ready-made repertoire "${key}" in the app`)
  return {
    key: repertoire.key,
    side: repertoire.side,
    name: repertoire.name[locale]!,
    idea: repertoire.idea[locale]!,
    chapters: repertoire.chapters.map(chapter => localizeChapter(chapter, starters.notes, locale)),
  }
}

/** The Matomo campaign of a call to action about one repertoire (add-opening-pages D6). */
export function openingCampaign(key: string): string {
  return `opening-${key.replace(/_/g, '-')}`
}
