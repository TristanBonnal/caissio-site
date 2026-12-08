import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { readLine, identify } from '../app/utils/finder.ts'

const data = JSON.parse(readFileSync('public/tools/openings.json', 'utf8'))
const sansOf = result => result.ok ? result.sans.join(' ') : result

test('reads moves with English letters, numbers and results', () => {
  assert.equal(sansOf(readLine('1.e4 c6 2.d4 d5 3.e5', 'en')), 'e4 c6 d4 d5 e5')
  assert.equal(sansOf(readLine('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 1-0', 'en')), 'e4 e5 Nf3 Nc6 Bb5 a6')
  assert.equal(sansOf(readLine('1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.0-0', 'en')), 'e4 e5 Nf3 Nc6 Bc4 Bc5 O-O')
})

test('reads moves with the page language\'s letters', () => {
  assert.equal(sansOf(readLine('1.e4 e5 2.Cf3 Cc6 3.Fb5', 'fr')), 'e4 e5 Nf3 Nc6 Bb5')
  assert.equal(sansOf(readLine('1.d4 d5 2.c4 e6 3.Cc3 Cf6 4.Ag5', 'es')), 'd4 d5 c4 e6 Nc3 Nf6 Bg5')
  assert.equal(sansOf(readLine('1.e4 e5 2.Cf3 Cc6 3.Bb5', 'pt-br')), 'e4 e5 Nf3 Nc6 Bb5')
  assert.equal(sansOf(readLine('1.e4 e5 2.Cf3 Cc6 3.Fc4 Fc5 4.c3 Cf6 5.d4 exd4 6.cxd4 Fb4+ 7.Rf1', 'fr')).split(' ').at(-1), 'Kf1')
})

test('in German, S is the knight, L the bishop and D the queen', () => {
  assert.equal(sansOf(readLine('1.e4 e5 2.Sf3 Sc6 3.Lb5 a6 4.La4 Sf6 5.O-O Le7 6.Te1', 'de')), 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1')
  assert.equal(sansOf(readLine('1.e4 d5 2.exd5 Dxd5 3.Sc3 Da5 4.d4 Sf6 5.Ld2 c6 6.Lc4 Lf5 7.Kf1', 'de')).split(' ').at(-1), 'Kf1')
  assert.equal(sansOf(readLine('1.e4 e5 2.Nf3 Nc6 3.Bb5', 'de')), 'e4 e5 Nf3 Nc6 Bb5')
})

test('in Spanish, R is the king and T the rook', () => {
  assert.equal(sansOf(readLine('1.e4 e5 2.Re2', 'es')), 'e4 e5 Ke2')
  assert.equal(sansOf(readLine('1.h4 a5 2.Th3', 'es')), 'h4 a5 Rh3')
})

test('falls back to English letters on a page in another language', () => {
  assert.equal(sansOf(readLine('1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1', 'es')), 'e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1')
  assert.equal(sansOf(readLine('1.e4 e5 2.Nf3 Nc6 3.Bb5', 'fr')), 'e4 e5 Nf3 Nc6 Bb5')
})

test('reads a PGN with tags, comments, variations and annotations', () => {
  const pgn = `[Event "Club championship"]
[White "A"]
[Black "B"]

1. e4 {best by test} c6 2. d4 d5 3. e5!? (3. Nc3 dxe4) 3... Bf5 $1 4. Nf3 e6 *`
  assert.equal(sansOf(readLine(pgn, 'en')), 'e4 c6 d4 d5 e5 Bf5 Nf3 e6')
})

test('reads a FEN as one position', () => {
  const result = readLine('rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3', 'en')
  assert.equal(result.ok, true)
  assert.deepEqual(result.sans, [])
  assert.equal(result.fens.length, 1)
})

test('names the first illegal move, by its number and side, as typed', () => {
  assert.deepEqual(readLine('1.e4 e5 2.Ke3', 'en'), { ok: false, error: { kind: 'illegal', moveNumber: 2, side: 'white', move: 'Ke3' } })
  assert.deepEqual(readLine('1.e4 e5 2.Cf3 Cc6 3.Fb5 Dxb5', 'fr'), { ok: false, error: { kind: 'illegal', moveNumber: 3, side: 'black', move: 'Dxb5' } })
})

test('says when nothing can be read', () => {
  assert.deepEqual(readLine('   ', 'en'), { ok: false, error: { kind: 'empty' } })
  assert.deepEqual(readLine('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0', 'en').error.kind, 'illegal')
})

test('the Advance Caro-Kann: its name, code, French name and repertoire', () => {
  const found = identify(readLine('1.e4 c6 2.d4 d5 3.e5', 'en'), data, 'fr')
  assert.equal(found.name, 'Caro-Kann Defense: Advance Variation')
  assert.equal(found.eco, 'B12')
  assert.equal(found.localName, data.translations['Caro-Kann Defense: Advance Variation'].fr)
  assert.equal(found.repertoire, 'caro_kann')
  assert.equal(found.fen.split(' ')[0], 'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR')
})

test('the Ruy Lopez typed in French: code C60 and the Ruy Lopez repertoire', () => {
  const found = identify(readLine('1.e4 e5 2.Cf3 Cc6 3.Fb5', 'fr'), data, 'fr')
  assert.equal(found.eco, 'C60')
  assert.match(found.name, /^Ruy Lopez/)
  assert.equal(found.repertoire, 'ruy_lopez')
})

test('a line that leaves the book keeps the last named position', () => {
  const found = identify(readLine('1.e4 c6 2.d4 d5 3.e5 Bf5 4.a4 a5 5.h4 h5 6.Ra3', 'en'), data, 'en')
  assert.equal(found.name.startsWith('Caro-Kann Defense: Advance Variation'), true)
  assert.equal(found.plies < 11, true)
  assert.equal(found.repertoire, 'caro_kann')
})

test('a FEN of a named position is named, without a line', () => {
  const found = identify(readLine('rnbqkbnr/pp1p1ppp/8/2pPp3/8/8/PPP1PPPP/RNBQKBNR w KQkq e6 0 3', 'en'), data, 'en')
  assert.equal(found.eco, 'A44')
})

test('a position outside the list has no name and no repertoire', () => {
  const found = identify(readLine('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', 'en'), data, 'en')
  assert.equal(found.name, null)
  assert.equal(found.repertoire, null)
})

test('a six-field text that is not a position says so', () => {
  assert.deepEqual(readLine('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBN w KQkq - 0 1', 'en'), { ok: false, error: { kind: 'fen' } })
})
