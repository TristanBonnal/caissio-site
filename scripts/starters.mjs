// The app's ready-made repertoires (add-opening-pages D1): the 12 PGN studies of
// assets/starters and their texts in the app's ARB files, replayed with chess.js into
// the data the openings hub and pages are built from.
import { readFile, readdir } from 'node:fs/promises'
import { join } from 'node:path'
import { Chess } from 'chess.js'
import { parseShapes } from './diagram.mjs'

export const siteLocaleByAppLocale = { fr: 'fr', en: 'en', es: 'es', pt: 'pt-br' }
const labelKeys = ['repertoiresTitle', 'startersAction', 'startersTitle']

export async function readAppSources(appDir) {
  const starterDir = join(appDir, 'assets/starters')
  const pgnFiles = (await readdir(starterDir)).filter(file => file.endsWith('.pgn'))
  const pgnByFile = Object.fromEntries(await Promise.all(pgnFiles.map(async file => [
    file.replace(/\.pgn$/, ''),
    await readFile(join(starterDir, file), 'utf8'),
  ])))
  const arbByLocale = Object.fromEntries(await Promise.all(Object.keys(siteLocaleByAppLocale).map(async appLocale => [
    appLocale,
    JSON.parse(await readFile(join(appDir, `lib/core/l10n/app_${appLocale}.arb`), 'utf8')),
  ])))
  return {
    enumSource: await readFile(join(appDir, 'lib/core/chess/starter_repertoires.dart'), 'utf8'),
    screenSource: await readFile(join(appDir, 'lib/features/repertoires/starter_repertoires_screen.dart'), 'utf8'),
    pgnByFile,
    arbByLocale,
  }
}

// The enum's values, in declaration (display) order: `caroKann(Side.black, 'caro_kann'),`.
function parseEnum(source) {
  const values = [...source.matchAll(/^\s*(\w+)\(Side\.(white|black), '(\w+)'\)[,;]/gm)]
    .map(([, name, side, file]) => ({ name, side, file }))
  if (values.length === 0) throw new Error('No ready-made repertoire found in starter_repertoires.dart')
  return values
}

// The cases of one `switch` in the screen: `'advance' => l10n.starterChapterAdvance,` or
// `StarterRepertoire.caroKann => l10n.starterCaroKann,`.
function parseSwitch(source, functionName) {
  const start = source.indexOf(`String ${functionName}(`)
  if (start === -1) throw new Error(`No ${functionName} in starter_repertoires_screen.dart`)
  const body = source.slice(start, source.indexOf('};', start))
  return Object.fromEntries([...body.matchAll(/(?:'(\w+)'|StarterRepertoire\.(\w+)) => l10n\.(\w+),/g)]
    .map(([, key, value, arbKey]) => [key ?? value, arbKey]))
}

// siteTexts: the languages the site has and the app lacks (add-german-language D4), each a
// map of the app's ARB keys to the site's own translation (i18n/starters-<locale>.json).
function textsOf(arbByLocale, siteTexts, arbKey, context) {
  const appTexts = Object.entries(siteLocaleByAppLocale).map(([appLocale, siteLocale]) => {
    const text = arbByLocale[appLocale]?.[arbKey]
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error(`Missing "${arbKey}" (${context}) in the ${siteLocale} ARB file (app_${appLocale}.arb)`)
    }
    return [siteLocale, text]
  })
  const siteOnlyTexts = Object.entries(siteTexts).map(([siteLocale, texts]) => {
    const text = texts[arbKey]
    if (typeof text !== 'string' || text.trim() === '') {
      throw new Error(`Missing "${arbKey}" (${context}) in the ${siteLocale} site translation (i18n/starters-${siteLocale}.json)`)
    }
    return [siteLocale, text]
  })
  return Object.fromEntries([...appTexts, ...siteOnlyTexts])
}

// Every ARB key the app maps a ready-made repertoire text to.
function appTextKeys(screenSource) {
  const switches = ['starterName', 'starterHint', 'starterNote', 'starterChapterName']
  return new Set([...labelKeys, ...switches.flatMap(name => Object.values(parseSwitch(screenSource, name)))])
}

/** The keys of the site's own translations that the app no longer has, as "<locale>: <key>". */
export function droppedSiteKeys({ screenSource }, siteTexts) {
  const keys = appTextKeys(screenSource)
  return Object.entries(siteTexts).flatMap(([siteLocale, texts]) =>
    Object.keys(texts).filter(key => !keys.has(key)).map(key => `${siteLocale}: ${key}`))
}

// A comment's note key and shapes: `{ note:caroC6 [%csl Gc8][%cal Gc6d5] }`.
function parseComment(comment) {
  const shapes = {}
  const note = comment.match(/note:(\w+)/)?.[1]
  if (note) shapes.note = note
  const { arrows, highlights } = parseShapes(comment)
  if (arrows.length) shapes.arrows = arrows
  if (highlights.length) shapes.highlights = highlights
  return shapes
}

const tokenPattern = /\{[^}]*\}|\(|\)|\d+\.(?:\.\.)?|\*|1-0|0-1|1\/2-1\/2|[^\s(){}]+/g

function splitGames(pgn) {
  return pgn.split(/(?=^\[Event )/m).map(game => game.trim()).filter(Boolean).map((game) => {
    const headers = Object.fromEntries([...game.matchAll(/^\[(\w+) "([^"]*)"\]$/gm)].map(([, name, value]) => [name, value]))
    return { headers, movetext: game.replace(/^\[.*\]$/gm, '').trim() }
  })
}

// One chapter's main line and side lines, replayed. A side line records the line it
// branches from (`parent`: null for the main line, else its index) and the number of
// plies played before its first move (`ply`).
function parseChapter(movetext, where) {
  const main = { moves: [], ply: 0, fens: [new Chess().fen()] }
  const sideLines = []
  const stack = [main]
  const current = () => stack[stack.length - 1]
  const played = line => line.moves.map(move => move.san).join(' ')

  for (const [token] of movetext.matchAll(tokenPattern)) {
    if (/^(\d+\.(\.\.)?|\*|1-0|0-1|1\/2-1\/2)$/.test(token)) continue
    const line = current()
    if (token.startsWith('{')) {
      if (line.moves.length === 0) throw new Error(`${where}: a comment before any move`)
      Object.assign(line.moves[line.moves.length - 1], parseComment(token))
    }
    else if (token === '(') {
      if (line.moves.length === 0) throw new Error(`${where}: a side line before any move`)
      const side = {
        moves: [],
        ply: line.ply + line.moves.length - 1,
        fens: [line.fens[line.fens.length - 2]],
        parent: line === main ? null : sideLines.indexOf(line),
      }
      sideLines.push(side)
      stack.push(side)
    }
    else if (token === ')') {
      if (stack.length === 1) throw new Error(`${where}: an unmatched ")"`)
      stack.pop()
    }
    else {
      const chess = new Chess(line.fens[line.fens.length - 1])
      let move
      try {
        move = chess.move(token)
      }
      catch {
        throw new Error(`${where}: illegal move "${token}" after "${played(line)}"`)
      }
      line.moves.push({ san: move.san })
      line.fens.push(chess.fen())
    }
  }
  if (stack.length !== 1) throw new Error(`${where}: an unclosed "("`)
  return { main, sideLines }
}

// The moves that define each opening, for its hub diagram: the position a player
// searching for it recognises (1.e4 c6 for the Caro-Kann). They must start one of the
// repertoire's chapters. A repertoire missing here falls back to the moves every
// chapter shares.
export const definingMoves = {
  italian: 'e4 e5 Nf3 Nc6 Bc4',
  london: 'd4 d5 Bf4',
  ruy_lopez: 'e4 e5 Nf3 Nc6 Bb5',
  queens_gambit: 'd4 d5 c4',
  english: 'c4',
  e4_others: 'e4',
  caro_kann: 'e4 c6',
  queens_gambit_declined: 'd4 d5 c4 e6',
  sicilian: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
  french: 'e4 e6',
  open_games: 'e4 e5',
  slav: 'd4 d5 c4 c6',
}

export const diagramDir = '/openings/diagrams'
export const thumbnailDir = '/openings/thumbnails'
const kebab = text => text.replace(/_/g, '-').replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase()

const hasShapes = move => Boolean(move.arrows || move.highlights)

export function buildStarters({ enumSource, screenSource, pgnByFile, arbByLocale }, { definingMoves = {}, siteTexts = {} } = {}) {
  const texts = (arbKey, context) => textsOf(arbByLocale, siteTexts, arbKey, context)
  const nameKeys = parseSwitch(screenSource, 'starterName')
  const hintKeys = parseSwitch(screenSource, 'starterHint')
  const noteKeys = parseSwitch(screenSource, 'starterNote')
  const chapterKeys = parseSwitch(screenSource, 'starterChapterName')
  const notes = {}

  const repertoires = parseEnum(enumSource).map(({ name, side, file }) => {
    const pgn = pgnByFile[file]
    if (pgn === undefined) throw new Error(`No assets/starters/${file}.pgn for ${name}`)
    // The positions of each chapter's main line, for the hub diagram.
    const fensByChapter = new Map()
    const chapters = splitGames(pgn).map(({ headers, movetext }) => {
      const key = headers.ChapterName
      const where = `${file}.pgn, chapter "${key}"`
      if (!key) throw new Error(`${file}.pgn: a chapter without ChapterName`)
      if (!chapterKeys[key]) throw new Error(`${where}: the app has no name for the chapter key "${key}"`)
      const { main, sideLines } = parseChapter(movetext, where)
      for (const move of [...main.moves, ...sideLines.flatMap(line => line.moves)]) {
        if (!move.note || notes[move.note]) continue
        if (!noteKeys[move.note]) throw new Error(`${where}: the app has no text for the note key "${move.note}"`)
        notes[move.note] = texts(noteKeys[move.note], `${where}, note ${move.note}`)
      }
      const shaped = main.moves.findLastIndex(hasShapes)
      const diagramPly = shaped === -1 ? main.moves.length : shaped + 1
      const chapter = {
        key,
        name: texts(chapterKeys[key], where),
        moves: main.moves,
        sideLines: sideLines.map(({ parent, ply, moves }) => ({ parent, ply, moves })),
        diagram: { ply: diagramPly, fen: main.fens[diagramPly], src: `${diagramDir}/${kebab(file)}-${kebab(key)}.svg` },
      }
      fensByChapter.set(chapter, main.fens)
      return chapter
    })

    let diagram
    if (definingMoves[file] === undefined) {
      let shared = 0
      while (chapters.every(chapter => chapter.moves[shared] && chapter.moves[shared].san === chapters[0].moves[shared].san)) shared++
      diagram = { ply: shared, fen: fensByChapter.get(chapters[0])[shared] }
    }
    else {
      const defining = definingMoves[file].split(' ')
      const chapter = chapters.find(({ moves }) => defining.every((san, index) => moves[index]?.san === san))
      if (!chapter) throw new Error(`${file}.pgn: no chapter starts with the defining moves "${definingMoves[file]}"`)
      diagram = { ply: defining.length, fen: fensByChapter.get(chapter)[defining.length] }
    }

    if (!nameKeys[name] || !hintKeys[name]) throw new Error(`starter_repertoires_screen.dart: no name or hint for ${name}`)
    return {
      key: file,
      side,
      name: texts(nameKeys[name], `${file}.pgn, name`),
      idea: texts(hintKeys[name], `${file}.pgn, idea`),
      diagram: { ...diagram, src: `${diagramDir}/${kebab(file)}.svg`, thumbnail: `${thumbnailDir}/${kebab(file)}.png` },
      chapters,
    }
  })

  const labels = Object.fromEntries(labelKeys.map(key => [key, texts(key, 'app label')]))
  return { labels, notes, repertoires }
}

// The board diagrams to render (D5): one per repertoire for the hub, one per chapter on
// its key position with the shapes the app draws at that move, all from the
// repertoire's side.
export function diagramsOf({ repertoires }) {
  return repertoires.flatMap(({ side, diagram, chapters }) => {
    const flip = side === 'black'
    return [
      { src: diagram.src, fen: diagram.fen, flip, arrows: [], highlights: [] },
      ...chapters.map(({ moves, diagram: { src, fen, ply } }) => ({
        src,
        fen,
        flip,
        arrows: moves[ply - 1]?.arrows ?? [],
        highlights: moves[ply - 1]?.highlights ?? [],
      })),
    ]
  })
}
