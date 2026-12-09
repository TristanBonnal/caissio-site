import { test } from 'node:test'
import assert from 'node:assert/strict'
import { PositionCounter, replay, leaveBookPly, leaverOf, leavingMove, distinctPositions, openingIndex, positionHash } from './book.mjs'

const line = sans => sans.split(' ')
const names = {
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -': ['B00', 'King\'s Pawn Game'],
  'rnbqkbnr/pp1ppppp/2p5/8/4P3/8/PPPP1PPP/RNBQKBNR w KQkq -': ['B10', 'Caro-Kann Defense'],
  'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq -': ['B12', 'Caro-Kann Defense: Advance Variation'],
  'rnbqkbnr/pp1p1ppp/8/2pPp3/8/8/PPP1PPPP/RNBQKBNR w KQkq e6': ['A44', 'Benoni Defense: Old Benoni'],
}
const openings = openingIndex(names)

function bookFrom(games, threshold) {
  const counter = new PositionCounter(4)
  for (const game of games) {
    const unique = distinctPositions(replay(line(game)).hashes)
    for (let i = 0; i < unique.length; i += 2) counter.add(unique[i], unique[i + 1])
  }
  return (hi, lo) => counter.count(hi, lo) >= threshold
}

test('counts positions and grows past its first size', () => {
  const counter = new PositionCounter(2)
  for (let i = 0; i < 1000; i++) counter.add(i, i * 7)
  counter.add(5, 35)
  assert.equal(counter.size, 1000)
  assert.equal(counter.count(5, 35), 2)
  assert.equal(counter.count(5, 36), 0)
})

test('replays a game into one 64-bit position hash per ply, ignoring move counters', () => {
  const { hashes, error } = replay(line('Nf3 Nf6 g3 g6'))
  assert.equal(error, undefined)
  assert.equal(hashes.length, 8)
  const other = replay(line('g3 g6 Nf3 Nf6')).hashes
  assert.deepEqual([...hashes.subarray(6)], [...other.subarray(6)])
})

test('reports an illegal move with its ply', () => {
  assert.match(replay(line('e4 e5 Ke3')).error, /ply 3/)
})

test('counts a position once per game for the book', () => {
  const { hashes } = replay(line('Nf3 Nf6 Ng1 Ng8 Nf3 Nf6'))
  assert.equal(distinctPositions(hashes).length, 8)
})

test('the book holds the positions reached in at least the threshold of games', () => {
  const games = ['e4 e5 Nf3 Nc6', 'e4 e5 Nf3 Nc6', 'e4 e5 Nf3 Nf6']
  const inBook = bookFrom(games, 2)
  const { hashes } = replay(line('e4 e5 Nf3 Nf6'))
  assert.equal(leaveBookPly(hashes, inBook), 4)
  assert.equal(leaveBookPly(replay(line('e4 e5 Nf3 Nc6')).hashes, inBook), 0)
  assert.equal(leaveBookPly(replay(line('e4 e5 Nf3 Nc6')).hashes, bookFrom(games, 3)), 4)
})

test('leaving the book is the first move out of it, even if the game transposes back in later', () => {
  const inBook = bookFrom(['Nf3 Nf6 g3 g6 Bg2 Bg7', 'Nf3 Nf6 g3 g6 Bg2 Bg7'], 2)
  assert.equal(leaveBookPly(replay(line('g3 g6 Nf3 Nf6 Bg2 Bg7')).hashes, inBook), 1)
  assert.equal(leaveBookPly(replay(line('Nf3 g6 g3 Nf6 Bg2 Bg7')).hashes, inBook), 2)
})

test('names who leaves first and on which move', () => {
  assert.equal(leaverOf(1), 'white')
  assert.equal(leaverOf(4), 'black')
  assert.equal(leavingMove(1), 1)
  assert.equal(leavingMove(4), 2)
  assert.equal(leavingMove(7), 4)
})

test('names a game after the family of the last named position it reaches', () => {
  const family = plies => openings.families[replay(line(plies), { openings }).opening]
  assert.deepEqual(openings.families, ['Benoni Defense', 'Caro-Kann Defense', 'King\'s Pawn Game'])
  assert.equal(family('e4 c6 d4 d5 e5 Bf5'), 'Caro-Kann Defense')
  assert.equal(family('e4 e5'), 'King\'s Pawn Game')
  assert.equal(family('d4 c5 d5 e5'), 'Benoni Defense')
  assert.equal(replay(line('Nf3 d5'), { openings }).opening, -1)
})

test('names only from the first plies it is given', () => {
  assert.equal(openings.families[replay(line('e4 c6 d4 d5 e5'), { openings, namePlies: 1 }).opening], 'King\'s Pawn Game')
})

test('hashes a repertoire position like a replayed game reaches it, by any move order', () => {
  const qgd = positionHash('rnbqkbnr/ppp2ppp/4p3/3p4/2PP4/8/PP2PPPP/RNBQKBNR w KQkq - 0 3')
  const reaches = (sans) => {
    const { hashes } = replay(line(sans))
    for (let i = 0; i < hashes.length; i += 2) if (hashes[i] === qgd[0] && hashes[i + 1] === qgd[1]) return true
    return false
  }
  assert.ok(reaches('d4 d5 c4 e6 Nc3'))
  assert.ok(reaches('c4 d5 d4 e6 Nf3'))
  assert.ok(!reaches('d4 d5 c4 c6'))
})
