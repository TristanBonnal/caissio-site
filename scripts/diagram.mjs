// Board diagrams for blog articles (design D2 of add-guide-articles): a FEN position drawn
// as a self-contained SVG: board, coordinates and arrows in vector, Caïssio's own pieces
// (raster artwork) embedded once each as WebP from scripts/assets/pieces.
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { validateFen } from 'chess.js'
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'

const square = 72
const board = square * 8
const files = 'abcdefgh'
const pieceNames = ['wK', 'wQ', 'wR', 'wB', 'wN', 'wP', 'bK', 'bQ', 'bR', 'bB', 'bN', 'bP']
const defaultPiecesDir = fileURLToPath(new URL('./assets/pieces/', import.meta.url))

// The app's Harbor board (BoardPalette in the app repo): light squares halfway between
// the palette's background and surface, dark squares its board accent lightened to a 2:1
// contrast; arrows in the palette's ink, and the app's red note shapes in its alert
// colour (the theme's error brick).
export const boardColors = { light: '#F7E8DE', dark: '#A5A7B5', arrow: '#0F3040', alert: '#A63D2A' }

const squarePattern = /^[a-h][1-8]$/
const shapeColors = 'GRYB'

// An arrow, optionally led by the app's colour code: e2e4 or Rf3e5.
export function parseArrow(text) {
  const color = shapeColors.includes(text?.[0] ?? '-') ? text[0] : undefined
  const squares = color ? text.slice(1) : text
  const from = squares?.slice(0, 2)
  const to = squares?.slice(2)
  if (!squarePattern.test(from ?? '') || !squarePattern.test(to ?? '')) {
    throw new Error(`Invalid arrow "${text}": expected two squares, such as e2e4`)
  }
  return color ? { from, to, color } : { from, to }
}

function parseSquare(text) {
  const match = text?.match(/^([GRYB])([a-h][1-8])$/)
  if (!match) throw new Error(`Invalid square "${text}": expected a colour code and a square, such as Gc8`)
  return { square: match[2], color: match[1] }
}

// The shapes of a PGN comment, in the app's codes: `[%cal Gc6d5,Rf3e5]` arrows and
// `[%csl Gc8]` highlighted squares, G, R, Y or B for the colour.
export function parseShapes(comment) {
  const codes = tag => [...comment.matchAll(new RegExp(`\\[%${tag} ([^\\]]*)\\]`, 'g'))].flatMap(([, list]) => list.split(',').map(code => code.trim()))
  return {
    arrows: codes('cal').map((code) => {
      if (!/^[GRYB][a-h][1-8][a-h][1-8]$/.test(code)) throw new Error(`Invalid arrow code "${code}"`)
      return parseArrow(code)
    }),
    highlights: codes('csl').map(parseSquare),
  }
}

// As in the app: a red shape is an alert, any other colour the action ink.
const shapeColor = color => color === 'R' ? boardColors.alert : boardColors.arrow

export function parseArgs(argv) {
  const positional = []
  const options = { flip: false, arrows: [], highlights: [] }
  for (let index = 0; index < argv.length; index++) {
    const arg = argv[index]
    if (arg === '--flip') options.flip = true
    else if (arg === '--arrow') {
      if (argv[index + 1] === undefined) throw new Error('--arrow needs two squares, such as e2e4')
      options.arrows.push(parseArrow(argv[++index]))
    }
    else if (arg === '--square') {
      if (argv[index + 1] === undefined) throw new Error('--square needs a colour code and a square, such as Gc8')
      options.highlights.push(parseSquare(argv[++index]))
    }
    else if (arg.startsWith('--')) throw new Error(`Unknown option ${arg}`)
    else positional.push(arg)
  }
  if (positional.length !== 2) {
    throw new Error('Usage: render-diagram <fen> <out.svg> [--flip] [--arrow [G|R]e2e4]... [--square Gc8]...')
  }
  return { fen: positional[0], out: positional[1], ...options }
}

// Each piece as base64 WebP, ready for a data URI.
export async function loadPieces(directory = defaultPiecesDir) {
  const entries = await Promise.all(pieceNames.map(async name => [name, (await readFile(`${directory}/${name}.webp`)).toString('base64')]))
  return Object.fromEntries(entries)
}

// Top-left corner of a square, in board units, as seen from White unless flipped.
function corner(name, flip) {
  const file = files.indexOf(name[0])
  const rank = Number(name[1]) - 1
  return flip ? [(7 - file) * square, rank * square] : [file * square, (7 - rank) * square]
}

function centre(name, flip) {
  const [x, y] = corner(name, flip)
  return [x + square / 2, y + square / 2]
}

const round = value => Math.round(value * 100) / 100

function arrowMarkup({ from, to, color }, flip) {
  const [x1, y1] = centre(from, flip)
  const [tipX, tipY] = centre(to, flip)
  const length = Math.hypot(tipX - x1, tipY - y1)
  const [ux, uy] = [(tipX - x1) / length, (tipY - y1) / length]
  const headLength = 28
  const headHalfWidth = 18
  const [baseX, baseY] = [tipX - ux * headLength, tipY - uy * headLength]
  const head = [
    [tipX, tipY],
    [baseX - uy * headHalfWidth, baseY + ux * headHalfWidth],
    [baseX + uy * headHalfWidth, baseY - ux * headHalfWidth],
  ].map(point => point.map(round).join(',')).join(' ')
  // The line ends a little inside the head so the joint shows no seam.
  const [x2, y2] = [baseX + ux * 2, baseY + uy * 2].map(round)
  const fill = shapeColor(color)
  return `<g data-arrow="${from}${to}" opacity="0.8"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${fill}" stroke-width="13" stroke-linecap="round"/><polygon points="${head}" fill="${fill}"/></g>`
}

// The app's ring around a highlighted square: 0.44 of a square in radius, a stroke of
// 0.6 of an arrow's width.
function highlightMarkup({ square: name, color }, flip) {
  const [cx, cy] = centre(name, flip)
  return `<circle data-highlight="${name}" cx="${cx}" cy="${cy}" r="${round(square * 0.44)}" fill="none" stroke="${shapeColor(color)}" stroke-width="${round(square * 0.18 * 0.6)}" opacity="0.8"/>`
}

const isDarkSquare = name => (files.indexOf(name[0]) + Number(name[1])) % 2 === 1

// Labels sit in the corner of the bottom row and left column, in the other square colour.
function coordinateMarkup(flip) {
  const label = (kind, text, squareName, x, y, anchor) => {
    const fill = isDarkSquare(squareName) ? boardColors.light : boardColors.dark
    return `<text data-${kind}="${text}" x="${x}" y="${y}"${anchor ? ` text-anchor="${anchor}"` : ''} fill="${fill}">${text}</text>`
  }
  const bottomRank = flip ? '8' : '1'
  const leftFile = flip ? 'h' : 'a'
  const columns = flip ? [...files].reverse() : [...files]
  const rows = flip ? [...'12345678'] : [...'87654321']
  return `<g font-family="Nunito, 'Segoe UI', Roboto, sans-serif" font-size="18" font-weight="700">${[
    ...columns.map((file, column) => label('file', file, `${file}${bottomRank}`, column * square + square - 4, board - 4, 'end')),
    ...rows.map((rank, row) => label('rank', rank, `${leftFile}${rank}`, 4, row * square + 18)),
  ].join('')}</g>`
}

// pieceType: the format of [pieces], WebP as loadPieces gives them, PNG for resvg, which
// reads no WebP. coordinates: false for a thumbnail, too small to read them.
export function renderDiagram({ fen, flip = false, arrows = [], highlights = [], pieces, pieceType = 'webp', coordinates = true }) {
  const validation = validateFen(fen)
  if (!validation.ok) throw new Error(`Invalid FEN "${fen}": ${validation.error}`)

  const squares = []
  for (let rank = 1; rank <= 8; rank++) {
    for (const file of files) {
      const name = `${file}${rank}`
      const [x, y] = corner(name, flip)
      squares.push(`<rect data-square="${name}" x="${x}" y="${y}" width="${square}" height="${square}" fill="${isDarkSquare(name) ? boardColors.dark : boardColors.light}"/>`)
    }
  }

  const placed = []
  const used = new Set()
  fen.split(' ')[0].split('/').forEach((row, rowIndex) => {
    let fileIndex = 0
    for (const symbol of row) {
      if (/\d/.test(symbol)) {
        fileIndex += Number(symbol)
        continue
      }
      const name = `${files[fileIndex]}${8 - rowIndex}`
      const piece = (symbol === symbol.toUpperCase() ? 'w' : 'b') + symbol.toUpperCase()
      const [x, y] = corner(name, flip)
      used.add(piece)
      placed.push(`<g data-piece="${piece}" data-square="${name}" transform="translate(${x} ${y})"><use href="#piece-${piece}"/></g>`)
      fileIndex++
    }
  })

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${board} ${board}" width="${board}" height="${board}">`,
    `<defs>${pieceNames.filter(piece => used.has(piece)).map(piece => `<image id="piece-${piece}" width="${square}" height="${square}" href="data:image/${pieceType};base64,${pieces[piece]}"/>`).join('')}</defs>`,
    ...squares,
    coordinates ? coordinateMarkup(flip) : '',
    ...placed,
    ...highlights.map(highlight => highlightMarkup(highlight, flip)),
    ...arrows.map(arrow => arrowMarkup(arrow, flip)),
    '</svg>\n',
  ].join('')
}

// A raster thumbnail of a position, [width] pixels wide, for lists where full vector
// diagrams would weigh too much (add-opening-pages D5): PNG, which the image module
// turns into AVIF and WebP at build time.
export async function renderThumbnail({ pieces, width, ...diagram }) {
  const pngPieces = Object.fromEntries(await Promise.all(Object.entries(pieces).map(async ([name, data]) => [
    name,
    (await sharp(Buffer.from(data, 'base64')).png().toBuffer()).toString('base64'),
  ])))
  const svg = renderDiagram({ ...diagram, pieces: pngPieces, pieceType: 'png', coordinates: false })
  return new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng()
}
