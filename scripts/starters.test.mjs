import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { readFile } from 'node:fs/promises'
import { buildStarters, diagramsOf, droppedSiteKeys, readAppSources } from './starters.mjs'

const fixtureDir = fileURLToPath(new URL('./fixtures/app/', import.meta.url))
const sources = await readAppSources(fixtureDir)
const german = JSON.parse(await readFile(new URL('./fixtures/starters-de.json', import.meta.url), 'utf8'))
const siteTexts = { de: german }

function withoutGermanKey(key) {
  const texts = { ...german }
  delete texts[key]
  return { de: texts }
}

function withPgn(pgn) {
  return { ...sources, pgnByFile: { ...sources.pgnByFile, caro_kann: pgn } }
}

function withoutArbKey(appLocale, key) {
  const arb = { ...sources.arbByLocale[appLocale] }
  delete arb[key]
  return { ...sources, arbByLocale: { ...sources.arbByLocale, [appLocale]: arb } }
}

test('records each repertoire from the app enum, with its side and names in four languages', () => {
  const { repertoires } = buildStarters(sources)
  assert.equal(repertoires.length, 1)
  const [caro] = repertoires
  assert.equal(caro.key, 'caro_kann')
  assert.equal(caro.side, 'black')
  assert.deepEqual(Object.keys(caro.name), ['fr', 'en', 'es', 'pt-br'])
  assert.equal(caro.name['pt-br'], 'Caro-Kann')
  assert.equal(caro.idea.en, '...c6 backs d5.')
  assert.deepEqual(caro.chapters.map(chapter => chapter.key), ['advance', 'exchange'])
  assert.equal(caro.chapters[0].name.fr, "Variante d'avance")
})

test('imports the app labels the call to action quotes', () => {
  const { labels } = buildStarters(sources)
  assert.equal(labels.startersTitle.fr, 'Répertoires prêts')
  assert.equal(labels.startersAction['pt-br'], 'Começar de um repertório pronto')
  assert.equal(labels.repertoiresTitle.es, 'Repertorios')
})

test('records a note with its arrows and highlights, the note in each language', () => {
  const { repertoires: [caro], notes } = buildStarters(sources)
  const c6 = caro.chapters[0].moves[1]
  assert.equal(c6.san, 'c6')
  assert.equal(c6.note, 'caroC6')
  assert.deepEqual(c6.highlights, [{ square: 'c8', color: 'G' }])
  assert.deepEqual(c6.arrows, [{ from: 'c6', to: 'd5', color: 'G' }])
  assert.deepEqual(caro.chapters[0].moves[5].arrows, [{ from: 'e7', to: 'e6', color: 'G' }, { from: 'f3', to: 'e5', color: 'R' }])
  assert.deepEqual(notes.caroBf5, {
    fr: "Le fou sort avant ...e6, qui l'enfermerait.",
    en: 'The bishop comes out before ...e6 would shut it in.',
    es: 'El alfil sale antes de ...e6.',
    'pt-br': 'O bispo sai antes de ...e6.',
  })
  assert.equal(caro.chapters[0].moves[2].note, undefined, 'a move without a comment has no note')
})

test('keeps the main line and each side line with its branch point', () => {
  const [advance] = buildStarters(sources).repertoires[0].chapters
  assert.deepEqual(advance.moves.map(move => move.san), ['e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5'])
  assert.equal(advance.sideLines.length, 2)
  const [h4, c4] = advance.sideLines
  // 4.h4 replaces 4.Nf3: it starts after six plies of the main line.
  assert.equal(h4.parent, null)
  assert.equal(h4.ply, 6)
  assert.deepEqual(h4.moves.map(move => move.san), ['h4', 'h5', 'Bd3', 'Bxd3'])
  assert.equal(h4.moves[1].note, 'caroH5')
  // 5.c4 replaces 5.Bd3 inside the 4.h4 line.
  assert.equal(c4.parent, 0)
  assert.equal(c4.ply, 8)
  assert.deepEqual(c4.moves.map(move => move.san), ['c4', 'e6'])
})

test('places each chapter diagram on the last main-line move with shapes, or on the final position', () => {
  const [advance, exchange] = buildStarters(sources).repertoires[0].chapters
  assert.equal(advance.diagram.ply, 6)
  assert.equal(advance.diagram.fen, 'rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/8/PPP2PPP/RNBQKBNR w KQkq - 1 4')
  assert.equal(exchange.diagram.ply, 8)
  assert.equal(exchange.diagram.fen, 'r1bqkbnr/pp2pppp/2n5/3p4/3P4/3B4/PPP2PPP/RNBQK1NR w KQkq - 2 5')
})

test('places the repertoire diagram after its defining moves, which start one of its chapters', () => {
  const [caro] = buildStarters(sources, { definingMoves: { caro_kann: 'e4 c6' } }).repertoires
  assert.equal(caro.diagram.ply, 2)
  assert.equal(caro.diagram.fen, 'rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2')
  // The exchange chapter, not the first one, starts with these.
  assert.equal(buildStarters(sources, { definingMoves: { caro_kann: 'e4 c6 d4 d5 exd5' } }).repertoires[0].diagram.ply, 5)
  assert.throws(() => buildStarters(sources, { definingMoves: { caro_kann: 'e4 c6 Nc3' } }), /caro_kann.*e4 c6 Nc3/)
})

test('without defining moves, places the repertoire diagram after the moves every chapter shares', () => {
  const [caro] = buildStarters(sources).repertoires
  assert.equal(caro.diagram.ply, 4)
  assert.equal(caro.diagram.fen, 'rnbqkbnr/pp2pppp/2p5/3p4/3PP3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3')
})

test('fails on a note with no Spanish text, naming the key and the language', () => {
  assert.throws(() => buildStarters(withoutArbKey('es', 'starterNoteCaroBf5')), (error) => {
    assert.match(error.message, /starterNoteCaroBf5/)
    assert.match(error.message, /\bes\b/)
    return true
  })
})

test('fails on a chapter name with no text in one language', () => {
  assert.throws(() => buildStarters(withoutArbKey('pt', 'starterChapterExchange')), /starterChapterExchange.*pt-br|pt-br.*starterChapterExchange/)
})

test('fails on a note key the app does not translate', () => {
  const pgn = sources.pgnByFile.caro_kann.replace('note:caroH5', 'note:caroUnknown')
  assert.throws(() => buildStarters(withPgn(pgn)), /caroUnknown/)
})

test('fails on an illegal move, naming the file and the chapter', () => {
  const pgn = sources.pgnByFile.caro_kann.replace('4. Bd3 Nc6', '4. Bd3 Nc5')
  assert.throws(() => buildStarters(withPgn(pgn)), (error) => {
    assert.match(error.message, /caro_kann\.pgn/)
    assert.match(error.message, /exchange/)
    assert.match(error.message, /Nc5/)
    return true
  })
})

test('names one diagram per chapter and one per repertoire, seen from its side', () => {
  const starters = buildStarters(sources)
  const diagrams = diagramsOf(starters)
  assert.deepEqual(diagrams.map(diagram => diagram.src), [
    '/openings/diagrams/caro-kann.svg',
    '/openings/diagrams/caro-kann-advance.svg',
    '/openings/diagrams/caro-kann-exchange.svg',
  ])
  assert.ok(diagrams.every(diagram => diagram.flip), 'a Black repertoire is seen from Black')
  const [hub, advance, exchange] = diagrams
  assert.equal(hub.fen, starters.repertoires[0].diagram.fen)
  assert.deepEqual(hub.arrows, [])
  // The advance diagram stands on 3...Bf5 and draws its shapes.
  assert.equal(advance.fen, starters.repertoires[0].chapters[0].diagram.fen)
  assert.deepEqual(advance.arrows, [{ from: 'e7', to: 'e6', color: 'G' }, { from: 'f3', to: 'e5', color: 'R' }])
  assert.deepEqual(advance.highlights, [])
  assert.deepEqual(exchange.arrows, [])
})

test('records where each diagram is served', () => {
  const [caro] = buildStarters(sources).repertoires
  assert.equal(caro.diagram.src, '/openings/diagrams/caro-kann.svg')
  assert.equal(caro.diagram.thumbnail, '/openings/thumbnails/caro-kann.png')
  assert.equal(caro.chapters[1].diagram.src, '/openings/diagrams/caro-kann-exchange.svg')
})

test('adds the German texts kept in the site to every name, chapter, note and label', () => {
  const { labels, notes, repertoires: [caro] } = buildStarters(sources, { siteTexts })
  assert.deepEqual(Object.keys(caro.name), ['fr', 'en', 'es', 'pt-br', 'de'])
  assert.equal(caro.idea.de, '...c6 stützt d5.')
  assert.equal(caro.chapters[0].name.de, 'Vorstoßvariante')
  assert.equal(notes.caroBf5.de, 'Der Läufer kommt heraus, bevor ...e6 ihn einsperrt.')
  assert.equal(labels.startersTitle.de, 'Fertige Repertoires')
})

test('fails on a note missing from the German translation, naming the key and de', () => {
  assert.throws(() => buildStarters(sources, { siteTexts: withoutGermanKey('starterNoteCaroH5') }), (error) => {
    assert.match(error.message, /starterNoteCaroH5/)
    assert.match(error.message, /\bde\b/)
    return true
  })
})

test('reports German keys the app no longer has', () => {
  assert.deepEqual(droppedSiteKeys(sources, siteTexts), [])
  assert.deepEqual(droppedSiteKeys(sources, { de: { ...german, starterNoteCaroOld: 'Alt.' } }), ['de: starterNoteCaroOld'])
})
