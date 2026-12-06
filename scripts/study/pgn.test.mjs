import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { zstdCompressSync } from 'node:zlib'
import { parseGames, splitCompleteGames, pzstdFrames } from './pgn.mjs'

const fixture = readFileSync(new URL('./fixtures/games.pgn', import.meta.url), 'utf8')
const games = [...parseGames(fixture)]

test('reads every game with the line it starts on', () => {
  assert.deepEqual(games.map(game => game.line), [1, 11, 21, 28])
})

test('reads the headers', () => {
  assert.equal(games[0].headers.Event, 'Rated Blitz game')
  assert.equal(games[0].headers.Site, 'https://lichess.org/game/aaaaaaaa')
  assert.equal(games[1].headers.BlackElo, '?')
})

test('reads moves without comments, clocks, annotations, move numbers or the result', () => {
  assert.deepEqual(games[0].plies.slice(0, 6), ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6'])
  assert.deepEqual(games[3].plies, ['c4', 'e5', 'Nc3', 'Nf6'])
  assert.equal(games[3].more, false)
})

test('skips variations', () => {
  assert.deepEqual(games[1].plies, ['d4', 'd5', 'c4'])
})

test('keeps only the first 40 plies and says the game goes on', () => {
  assert.equal(games[0].plies.length, 40)
  assert.equal(games[0].plies[39], 'Nxd6')
  assert.equal(games[0].more, true)
})

test('takes a ply limit', () => {
  const [game] = parseGames(fixture, { maxPlies: 4 })
  assert.deepEqual(game.plies, ['e4', 'e5', 'Nf3', 'Nc6'])
  assert.equal(game.more, true)
})

test('reports a malformed game with its line and goes on with the next one', () => {
  assert.equal(games[2].headers, undefined)
  assert.equal(games[2].line, 21)
  assert.equal(games[2].errorLine, 23)
  assert.match(games[2].error, /malformed header \[Result "0-1"$/)
  const [bad] = parseGames('[Event "x"]\n\n1. e4 zz 1-0\n', { firstLine: 10 })
  assert.equal(bad.errorLine, 12)
  assert.match(bad.error, /unknown move "zz"/)
  assert.equal(games[3].headers.Site, 'https://lichess.org/game/dddddddd')
})

test('counts lines from the given first line', () => {
  const [game] = parseGames(fixture, { firstLine: 101 })
  assert.equal(game.line, 101)
})

test('cuts a text after its last complete game', () => {
  const cut = fixture.indexOf('[Site "https://lichess.org/game/dddddddd"]')
  const { complete, rest } = splitCompleteGames(fixture.slice(0, cut))
  assert.equal([...parseGames(complete)].length, 3)
  assert.ok(rest.startsWith('[Event "Rapid swiss'))
  assert.deepEqual(splitCompleteGames('[Event "x"]\n'), { complete: '', rest: '[Event "x"]\n' })
})

test('strips the pzstd skippable frames before each zstd frame', async () => {
  const frame = text => {
    const compressed = zstdCompressSync(Buffer.from(text))
    const header = Buffer.alloc(12)
    header.writeUInt32LE(0x184D2A50, 0)
    header.writeUInt32LE(4, 4)
    header.writeUInt32LE(compressed.length, 8)
    return Buffer.concat([header, compressed])
  }
  const file = Buffer.concat([frame('hello '), frame('world')])
  const pieces = [file.subarray(0, 5), file.subarray(5, 30), file.subarray(30)]
  const frames = []
  for await (const piece of pzstdFrames((async function* () { yield* pieces })())) frames.push(piece)
  assert.equal(Buffer.concat(frames).length, file.length - 24)
  assert.equal(frames.length, 2)
})

test('refuses a file that is not in the pzstd format', async () => {
  const run = async () => {
    for await (const frame of pzstdFrames((async function* () { yield Buffer.from('not zstd at all') })())) void frame
  }
  await assert.rejects(run, /pzstd/)
})
