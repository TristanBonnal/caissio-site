// Worker of `npm run study:opening-depth`: parses one chunk of games, keeps the study's games,
// replays the book games (both players 2200+) and the sampled games, and returns typed arrays.
import { parentPort, workerData } from 'node:worker_threads'
import { distinctPositions, replay } from './book.mjs'
import { parseGames } from './pgn.mjs'
import { SPEEDS, gameId, isSampled, keepGame } from './stats.mjs'

const { openings, sampleEvery, bookRating, plies: maxPlies } = workerData
const openingLookup = { families: openings.families, byHash: new Map(openings.byHash) }

parentPort.on('message', ({ seq, bytes }) => {
  const text = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength).toString('utf8')
  const kept = [0, 0, 0]
  const sampledBySpeed = [0, 0, 0]
  const malformed = []
  const book = []
  const samples = []
  let read = 0
  let bookGames = 0
  for (const game of parseGames(text, { maxPlies })) {
    read++
    if (game.error) {
      malformed.push({ line: game.errorLine, error: game.error })
      continue
    }
    const record = keepGame(game)
    if (!record) continue
    const speed = SPEEDS.indexOf(record.speed)
    const sampled = isSampled(gameId(game.headers.Site ?? ''), sampleEvery)
    const strong = record.whiteElo >= bookRating && record.blackElo >= bookRating
    if (!sampled && !strong) {
      kept[speed]++
      continue
    }
    const { hashes, opening, error } = replay(game.plies, { openings: openingLookup })
    if (error) {
      malformed.push({ line: game.line, error })
      continue
    }
    kept[speed]++
    if (strong) {
      bookGames++
      book.push(distinctPositions(hashes))
    }
    if (sampled) {
      sampledBySpeed[speed]++
      samples.push({ speed, whiteElo: record.whiteElo, blackElo: record.blackElo, result: record.result * 2, opening, hashes })
    }
  }
  const bookHashes = new Uint32Array(book.reduce((sum, positions) => sum + positions.length, 0))
  let offset = 0
  for (const positions of book) {
    bookHashes.set(positions, offset)
    offset += positions.length
  }
  const meta = new Int32Array(samples.length * 6)
  const sampleHashes = new Uint32Array(samples.length * maxPlies * 2)
  samples.forEach((sample, i) => {
    meta.set([sample.speed, sample.whiteElo, sample.blackElo, sample.result, sample.opening, sample.hashes.length / 2], i * 6)
    sampleHashes.set(sample.hashes, i * maxPlies * 2)
  })
  const lines = text.split('\n').length - 1
  parentPort.postMessage(
    { seq, lines, read, kept, sampled: sampledBySpeed, malformed, bookGames, bookHashes, meta, sampleHashes },
    [bookHashes.buffer, meta.buffer, sampleHashes.buffer],
  )
})
