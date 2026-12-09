// Usage: npm run study:opening-depth -- <YYYY-MM> [--file <local .pgn.zst>] [--book-threshold 50]
// Rebuilds content/data/opening-depth-<YYYY-MM>.json from that month of the lichess open
// database (publish-opening-depth-study): one streamed pass, aggregates written at the end.
import { createReadStream } from 'node:fs'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { availableParallelism } from 'node:os'
import { dirname, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { Worker } from 'node:worker_threads'
import { zstdDecompressSync } from 'node:zlib'
import { summarize } from './aggregate.mjs'
import { PositionCounter, leaveBookPly, openingIndex, positionHash } from './book.mjs'
import { pzstdFrames } from './pgn.mjs'
import { BANDS, MIN_PLIES, SPEEDS, THIN_CELL } from './stats.mjs'

const PLIES = 40
const BOOK_RATING = 2200
const SAMPLE_EVERY = 11
const SENSITIVITY = [25, 100]
const SAME_LEVEL_POINTS = 100
const EVENT_BOUNDARY = Buffer.from('\n\n[Event ')

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { 'file': { type: 'string' }, 'book-threshold': { type: 'string', default: '50' }, 'out': { type: 'string' } },
})
const month = positionals[0]
if (!/^\d{4}-\d{2}$/.test(month ?? '')) {
  console.error('Usage: npm run study:opening-depth -- <YYYY-MM> [--file <local .pgn.zst>] [--book-threshold 50]')
  process.exit(1)
}
const threshold = Number.parseInt(values['book-threshold'], 10)
const source = `https://database.lichess.org/standard/lichess_db_standard_rated_${month}.pgn.zst`
const outputFile = resolve(values.out ?? `content/data/opening-depth-${month}.json`)

async function* input() {
  if (values.file) {
    yield* createReadStream(values.file, { highWaterMark: 1 << 22 })
    return
  }
  const response = await fetch(source)
  if (!response.ok) throw new Error(`${source} answered ${response.status}`)
  for await (const chunk of response.body) yield Buffer.from(chunk)
}

class SampleStore {
  constructor() {
    this.parts = []
    this.length = 0
  }

  add(meta, hashes) {
    if (meta.length) this.parts.push({ meta, hashes })
    this.length += meta.length / 6
  }

  * games(inBook, openingsCount) {
    for (const { meta, hashes } of this.parts) {
      for (let i = 0; i < meta.length / 6; i++) {
        const [speed, whiteElo, blackElo, result, opening, plies] = meta.subarray(i * 6, i * 6 + 6)
        const own = hashes.subarray(i * PLIES * 2, i * PLIES * 2 + plies * 2)
        yield { speed: SPEEDS[speed], whiteElo, blackElo, result: result / 2, opening: opening < openingsCount ? opening : -1, leavePly: leaveBookPly(own, inBook), hashes: own }
      }
    }
  }
}

async function main() {
  const names = JSON.parse(await readFile('public/tools/openings.json', 'utf8')).names
  const openings = openingIndex(names)
  // The app's repertoires, each counted at the position the app shows for it (opening-study-data D1).
  const repertoires = JSON.parse(await readFile('app/data/starters.json', 'utf8')).repertoires.map(({ key, side, diagram }) => {
    const [hi, lo] = positionHash(diagram.fen)
    return { key, side, fen: diagram.fen, ply: diagram.ply, hi, lo }
  })
  const counter = new PositionCounter(24)
  const samples = new SampleStore()
  const totals = { read: 0, kept: [0, 0, 0], sampled: [0, 0, 0], bookGames: 0, malformed: [] }
  const linesBySeq = []

  const size = Math.max(1, availableParallelism() - 1)
  const workerData = { openings: { families: openings.families, byHash: [...openings.byHash] }, sampleEvery: SAMPLE_EVERY, bookRating: BOOK_RATING, plies: PLIES }
  const workers = Array.from({ length: size }, () => new Worker(new URL('./worker.mjs', import.meta.url), { workerData }))
  const idle = [...workers]
  const waiting = []
  let failure = null
  for (const worker of workers) {
    worker.on('error', (error) => { failure = error })
    worker.on('message', (result) => {
      linesBySeq[result.seq] = result.lines
      totals.read += result.read
      result.kept.forEach((n, i) => { totals.kept[i] += n })
      result.sampled.forEach((n, i) => { totals.sampled[i] += n })
      totals.bookGames += result.bookGames
      for (const bad of result.malformed) totals.malformed.push({ seq: result.seq, ...bad })
      const hashes = result.bookHashes
      for (let i = 0; i < hashes.length; i += 2) counter.add(hashes[i], hashes[i + 1])
      samples.add(result.meta, result.sampleHashes)
      idle.push(worker)
      waiting.shift()?.()
    })
  }
  const nextWorker = async () => {
    while (!idle.length) {
      if (failure) throw failure
      await new Promise(done => waiting.push(done))
    }
    return idle.shift()
  }

  let seq = 0
  let rest = Buffer.alloc(0)
  let compressed = 0
  const started = Date.now()
  const dispatch = async (bytes) => {
    const worker = await nextWorker()
    worker.postMessage({ seq: seq++, bytes })
  }
  for await (const frame of pzstdFrames(input())) {
    compressed += frame.length + 12
    const text = Buffer.concat([rest, zstdDecompressSync(frame)])
    const cut = text.lastIndexOf(EVENT_BOUNDARY)
    if (cut < 0) {
      rest = text
      continue
    }
    rest = Buffer.from(text.subarray(cut + 2))
    await dispatch(text.subarray(0, cut + 2))
    if (seq % 50 === 0) {
      const seconds = (Date.now() - started) / 1000
      console.error(`${(compressed / 1e9).toFixed(1)} GB read in ${seconds.toFixed(0)} s, ${totals.read} games, ${counter.size} book candidates, ${samples.length} sampled`)
    }
  }
  if (rest.length) await dispatch(rest)
  while (idle.length < workers.length) {
    if (failure) throw failure
    await new Promise(done => waiting.push(done))
  }
  await Promise.all(workers.map(worker => worker.terminate()))

  const lineOffsets = []
  linesBySeq.reduce((offset, lines, index) => (lineOffsets[index] = offset) + lines, 0)
  const malformed = totals.malformed.map(({ seq: chunk, line, error }) => ({ line: lineOffsets[chunk] + line, error })).sort((a, b) => a.line - b.line)
  for (const { line, error } of malformed.slice(0, 20)) console.error(`line ${line}: ${error}`)

  const summaryAt = (book, extra = {}) => summarize(samples.games((hi, lo) => counter.count(hi, lo) >= book, openings.families.length), { families: openings.families, ...extra })
  const main = summaryAt(threshold, { repertoires })
  const sensitivity = Object.fromEntries(SENSITIVITY.filter(book => book !== threshold).map((book) => {
    const summary = summaryAt(book)
    return [book, {
      bookPositions: counter.atLeast(book),
      leavingMedian: summary.leaving.all.map(({ band, median, tooFew }) => ({ band, median: tooFew ? null : median })),
      leaverScore: summary.leaverScore.all.map(({ band, score, tooFew }) => ({ band, score: tooFew ? null : score })),
    }]
  }))
  const sum = list => list.reduce((a, b) => a + b, 0)
  const aggregates = {
    study: 'opening-depth',
    month,
    source,
    sourceLicense: 'CC0 1.0',
    definitions: {
      speeds: SPEEDS,
      minPlies: MIN_PLIES,
      bands: BANDS,
      sameLevelPoints: SAME_LEVEL_POINTS,
      book: { minRating: BOOK_RATING, threshold, plies: PLIES },
      openingPlies: PLIES,
      thinCell: THIN_CELL,
      sampleEvery: SAMPLE_EVERY,
    },
    counts: {
      gamesRead: totals.read,
      malformed: malformed.length,
      kept: { ...Object.fromEntries(SPEEDS.map((speed, i) => [speed, totals.kept[i]])), total: sum(totals.kept) },
      sampled: { ...Object.fromEntries(SPEEDS.map((speed, i) => [speed, totals.sampled[i]])), total: sum(totals.sampled) },
      bookGames: totals.bookGames,
      bookPositions: counter.atLeast(threshold),
    },
    ...main,
    sensitivity,
  }
  await mkdir(dirname(outputFile), { recursive: true })
  await writeFile(outputFile, `${JSON.stringify(aggregates, null, 2)}\n`)
  console.error(`${aggregates.counts.kept.total} games kept, ${aggregates.counts.sampled.total} sampled, ${malformed.length} malformed, in ${((Date.now() - started) / 1000).toFixed(0)} s → ${outputFile}`)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
