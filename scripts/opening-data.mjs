// The opening name finder's data (add-free-tools D3), built from the app repo's opening list
// (lichess-org/chess-openings, CC0) and translated names, and from the ready-made repertoires of
// app/data/starters.json. Pure, so that node --test checks it (scripts/opening-data.test.mjs).
import { Chess } from 'chess.js'

const appLocales = { fr: 'fr', es: 'es', pt: 'pt-br' }

/** The app's position key: a FEN's placement, side to move, castling and en passant square. */
export function positionKey(fen) {
  return fen.split(' ').slice(0, 4).join(' ')
}

function dataRows(tsv) {
  return tsv.split(/\r?\n/).filter(row => row.trim() && !row.startsWith('#')).map(row => row.split('\t'))
}

// Every full line of a chapter: the main line, then each side line after the first plies (counted
// from the start of the game) of its parent, the main line or an earlier side line.
function chapterLines(chapter) {
  const main = chapter.moves.map(move => move.san)
  const sideLines = []
  for (const sideLine of chapter.sideLines) {
    const parent = sideLine.parent === null ? main : sideLines[sideLine.parent]
    sideLines.push([...parent.slice(0, sideLine.ply), ...sideLine.moves.map(move => move.san)])
  }
  return [main, ...sideLines]
}

// How far a line follows a repertoire's defining moves: past them all ranks above any part.
function definingScore(sans, defining) {
  let matched = 0
  while (matched < defining.length && sans[matched] === defining[matched]) matched++
  return matched === defining.length ? 100 + matched : matched
}

export function buildOpeningData({ openingsTsv, starterNamesTsv, starters, definingMoves }) {
  const names = {}
  for (const [key, eco, name] of dataRows(openingsTsv)) names[key] = [eco, name]

  const [header, ...rows] = dataRows(starterNamesTsv)
  const translations = {}
  for (const row of rows) {
    const english = row[header.indexOf('en')]
    translations[english] = Object.fromEntries(Object.entries(appLocales).map(([appCode, siteCode]) => [siteCode, row[header.indexOf(appCode)]]))
  }

  const best = {}
  for (const repertoire of starters.repertoires) {
    const defining = (definingMoves[repertoire.key] ?? '').split(' ').filter(Boolean)
    for (const chapter of repertoire.chapters) {
      for (const sans of chapterLines(chapter)) {
        const chess = new Chess()
        sans.forEach((san, index) => {
          chess.move(san)
          const key = positionKey(chess.fen())
          const score = definingScore(sans.slice(0, index + 1), defining)
          if (!best[key] || score > best[key].score) best[key] = { score, repertoire: repertoire.key }
        })
      }
    }
  }
  const repertoires = Object.fromEntries(Object.entries(best).map(([key, { repertoire }]) => [key, repertoire]))

  return { names, translations, repertoires }
}
