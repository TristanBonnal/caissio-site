import { test } from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { renderDiagram, renderThumbnail, parseArrow, parseArgs, parseShapes, loadPieces, boardColors } from './diagram.mjs'

const ruyLopez = 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R b KQkq - 3 3'
const pieces = await loadPieces()

function pieceAt(svg, square) {
  return svg.match(new RegExp(`<g data-piece="(\\w\\w)" data-square="${square}" transform="translate\\((\\d+) (\\d+)\\)">`))
}

test('parses an arrow into board squares', () => {
  assert.deepEqual(parseArrow('e2e4'), { from: 'e2', to: 'e4' })
  assert.deepEqual(parseArrow('g8f6'), { from: 'g8', to: 'f6' })
  assert.throws(() => parseArrow('e2e9'), /arrow/)
  assert.throws(() => parseArrow('e2'), /arrow/)
})

test('reads the command line', () => {
  assert.deepEqual(parseArgs([ruyLopez, 'out.svg']), { fen: ruyLopez, out: 'out.svg', flip: false, arrows: [], highlights: [] })
  assert.deepEqual(parseArgs([ruyLopez, 'out.svg', '--flip', '--arrow', 'a7a6', '--arrow', 'b5c6']), {
    fen: ruyLopez, out: 'out.svg', flip: true, arrows: [{ from: 'a7', to: 'a6' }, { from: 'b5', to: 'c6' }], highlights: [],
  })
  assert.throws(() => parseArgs([ruyLopez]), /usage/i)
  assert.throws(() => parseArgs([ruyLopez, 'out.svg', '--arrow']), /arrow/)
  assert.throws(() => parseArgs([ruyLopez, 'out.svg', '--zoom']), /--zoom/)
})

test('refuses an invalid position', () => {
  assert.throws(() => renderDiagram({ fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP w KQkq - 0 1', pieces }), /FEN/)
  assert.throws(() => renderDiagram({ fen: '8/8/8/8/8/8/8/8 w - - 0 1', pieces }), /FEN/)
})

test('draws a square vector board, with images only for the pieces', () => {
  const svg = renderDiagram({ fen: ruyLopez, pieces })
  assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 576 576" width="576" height="576"/)
  assert.equal(svg.match(/<rect data-square=/g).length, 64)
  const images = [...svg.matchAll(/<image [^>]*href="([^"]*)"/g)].map(match => match[1])
  assert.ok(images.length > 0 && images.every(href => href.startsWith('data:image/webp;base64,')), 'pieces embedded as WebP data')
  assert.doesNotMatch(svg, /xlink:href|href="(?!data:|#)/, 'no external reference, which an SVG loaded as an image could not fetch')
})

test('colors the squares from the site palette, a1 dark', () => {
  const svg = renderDiagram({ fen: ruyLopez, pieces })
  assert.match(svg, new RegExp(`<rect data-square="a1" x="0" y="504" width="72" height="72" fill="${boardColors.dark}"/>`))
  assert.match(svg, new RegExp(`<rect data-square="h1" x="504" y="504" width="72" height="72" fill="${boardColors.light}"/>`))
})

test('places every piece on its square, White at the bottom', () => {
  const svg = renderDiagram({ fen: ruyLopez, pieces })
  assert.equal(svg.match(/<g data-piece=/g).length, 32)
  assert.deepEqual(pieceAt(svg, 'b5').slice(1), ['wB', '72', '216'])
  assert.deepEqual(pieceAt(svg, 'c6').slice(1), ['bN', '144', '144'])
  assert.deepEqual(pieceAt(svg, 'e1').slice(1), ['wK', '288', '504'])
  assert.equal(pieceAt(svg, 'f1'), null)
})

test('flips the board to show Black at the bottom', () => {
  const svg = renderDiagram({ fen: ruyLopez, flip: true, pieces })
  assert.deepEqual(pieceAt(svg, 'b5').slice(1), ['wB', '432', '288'])
  assert.deepEqual(pieceAt(svg, 'e8').slice(1), ['bK', '216', '504'])
  assert.match(svg, /<rect data-square="h8" x="0" y="504"/)
})

test('labels files along the bottom and ranks along the left edge, in board order', () => {
  const files = svg => [...svg.matchAll(/<text data-file="(\w)"/g)].map(match => match[1]).join('')
  const ranks = svg => [...svg.matchAll(/<text data-rank="(\d)"/g)].map(match => match[1]).join('')
  assert.equal(files(renderDiagram({ fen: ruyLopez, pieces })), 'abcdefgh')
  assert.equal(ranks(renderDiagram({ fen: ruyLopez, pieces })), '87654321')
  assert.equal(files(renderDiagram({ fen: ruyLopez, flip: true, pieces })), 'hgfedcba')
  assert.equal(ranks(renderDiagram({ fen: ruyLopez, flip: true, pieces })), '12345678')
})

test('defines each piece type once and places it with a reference', () => {
  const svg = renderDiagram({ fen: ruyLopez, pieces })
  const defined = [...svg.matchAll(/<image id="piece-(\w\w)"/g)].map(match => match[1]).sort()
  assert.deepEqual(defined, ['bB', 'bK', 'bN', 'bP', 'bQ', 'bR', 'wB', 'wK', 'wN', 'wP', 'wQ', 'wR'])
  assert.match(svg, /<g data-piece="wB" data-square="b5" transform="translate\(72 216\)"><use href="#piece-wB"\/><\/g>/)

  const lucena = renderDiagram({ fen: '3K4/3P2k1/8/8/8/8/2r5/5R2 w - - 0 1', pieces })
  assert.deepEqual([...lucena.matchAll(/<image id="piece-(\w\w)"/g)].map(match => match[1]).sort(), ['bK', 'bR', 'wK', 'wP', 'wR'])
})

test('embeds pieces sharp enough for a 3x screen density', async () => {
  for (const [name, data] of Object.entries(pieces)) {
    const { width, height, format } = await sharp(Buffer.from(data, 'base64')).metadata()
    assert.equal(format, 'webp', name)
    assert.ok(width >= 72 * 3 && height >= 72 * 3, `${name} is ${width}x${height}`)
  }
})

test('draws an arrow from the centre of one square towards the centre of another', () => {
  const svg = renderDiagram({ fen: ruyLopez, arrows: [{ from: 'a7', to: 'a6' }], pieces })
  const arrow = svg.match(/<g data-arrow="a7a6"[^>]*><line x1="(\d+(?:\.\d+)?)" y1="(\d+(?:\.\d+)?)" x2="(\d+(?:\.\d+)?)" y2="(\d+(?:\.\d+)?)"/)
  assert.ok(arrow, 'arrow drawn')
  const [x1, y1, x2, y2] = arrow.slice(1).map(Number)
  assert.deepEqual([x1, y1], [36, 108])
  assert.equal(x2, 36)
  assert.ok(y2 > 108 && y2 < 180, `line stops before a6's centre to leave room for the head, got ${y2}`)
  assert.ok(svg.indexOf('data-arrow') > svg.lastIndexOf('data-piece'), 'arrows are drawn above the pieces')

  const flipped = renderDiagram({ fen: ruyLopez, flip: true, arrows: [{ from: 'a7', to: 'a6' }], pieces })
  assert.match(flipped, /<g data-arrow="a7a6"[^>]*><line x1="540" y1="468"/)
})

const caroAdvance = 'rn1qkbnr/pp3ppp/4p3/2ppPb2/3P4/5N2/PPP1BPPP/RNBQK2R w KQkq - 0 6'

test('reads arrows and highlighted squares from the app\'s comment codes', () => {
  assert.deepEqual(parseShapes('{ note:caroC6 [%csl Gc8][%cal Gc6d5,Rf3e5] }'), {
    arrows: [{ from: 'c6', to: 'd5', color: 'G' }, { from: 'f3', to: 'e5', color: 'R' }],
    highlights: [{ square: 'c8', color: 'G' }],
  })
  assert.deepEqual(parseShapes('{ note:caroTwoKnights }'), { arrows: [], highlights: [] })
  assert.deepEqual(parseShapes('[%csl Rd4,Gd5]').highlights, [{ square: 'd4', color: 'R' }, { square: 'd5', color: 'G' }])
  assert.throws(() => parseShapes('[%cal Xc6d5]'), /Xc6d5/)
  assert.throws(() => parseShapes('[%csl Gc9]'), /Gc9/)
})

test('draws a red arrow in the alert colour and the others in ink, as the app does', () => {
  assert.notEqual(boardColors.alert, boardColors.arrow)
  const svg = renderDiagram({ fen: caroAdvance, arrows: [{ from: 'c5', to: 'd4', color: 'G' }, { from: 'f3', to: 'e5', color: 'R' }, { from: 'a7', to: 'a6' }], pieces })
  const colour = name => svg.match(new RegExp(`<g data-arrow="${name}"[^>]*><line [^>]*stroke="([^"]+)"`))?.[1]
  assert.equal(colour('c5d4'), boardColors.arrow)
  assert.equal(colour('f3e5'), boardColors.alert)
  assert.equal(colour('a7a6'), boardColors.arrow)
})

test('rings a highlighted square, above the pieces, from either side', () => {
  const svg = renderDiagram({ fen: caroAdvance, highlights: [{ square: 'c8', color: 'G' }, { square: 'd4', color: 'R' }], pieces })
  const ring = name => svg.match(new RegExp(`<circle data-highlight="${name}" cx="([\\d.]+)" cy="([\\d.]+)" r="[\\d.]+" fill="none" stroke="([^"]+)"`))
  assert.deepEqual(ring('c8').slice(1), ['180', '36', boardColors.arrow])
  assert.deepEqual(ring('d4').slice(1), ['252', '324', boardColors.alert])
  assert.ok(svg.indexOf('data-highlight') > svg.lastIndexOf('data-piece'), 'rings are drawn above the pieces')

  const flipped = renderDiagram({ fen: caroAdvance, flip: true, highlights: [{ square: 'c8', color: 'G' }], pieces })
  assert.deepEqual(flipped.match(/<circle data-highlight="c8" cx="([\d.]+)" cy="([\d.]+)"/).slice(1), ['396', '540'])
})

test('reads coloured arrows and rings on the command line', () => {
  assert.deepEqual(parseArgs([caroAdvance, 'out.svg', '--arrow', 'Rf3e5', '--square', 'Gc8']), {
    fen: caroAdvance, out: 'out.svg', flip: false, arrows: [{ from: 'f3', to: 'e5', color: 'R' }], highlights: [{ square: 'c8', color: 'G' }],
  })
  assert.throws(() => parseArgs([caroAdvance, 'out.svg', '--square', 'c9']), /square/)
})

test('renders a light raster thumbnail with its pieces and no coordinates', async () => {
  const png = await renderThumbnail({ fen: caroAdvance, flip: true, pieces, width: 480 })
  const image = sharp(png)
  const { width, height, format } = await image.metadata()
  assert.deepEqual([format, width, height], ['png', 480, 480])
  // e8 holds the black king seen from Black: its square is not a plain board colour.
  const { data } = await sharp(png).extract({ left: 3 * 60, top: 7 * 60, width: 60, height: 60 }).greyscale().raw().toBuffer({ resolveWithObject: true })
  const shades = new Set(data)
  assert.ok(shades.size > 20, `the king is drawn on e8 (${shades.size} shades)`)
  // c8, empty and on the bottom row where its file label would sit, is one plain colour.
  const labelled = await sharp(png).extract({ left: 5 * 60, top: 7 * 60, width: 60, height: 60 }).greyscale().raw().toBuffer()
  assert.equal(new Set(labelled).size, 1, 'no coordinate drawn on c8')
})
