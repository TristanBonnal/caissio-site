// "The book" of the opening depth study (publish-opening-depth-study D2): positions reached in
// at least a threshold of games between strong players, and where a game leaves them.
import { Chess } from 'chess.js'

/** Counts 64-bit position hashes (two 32-bit halves) in an open-addressing table that grows. */
export class PositionCounter {
  /** @param {number} log2Capacity */
  constructor(log2Capacity = 20) {
    this.size = 0
    this.allocate(1 << log2Capacity)
  }

  allocate(capacity) {
    this.capacity = capacity
    this.mask = capacity - 1
    this.his = new Uint32Array(capacity)
    this.los = new Uint32Array(capacity)
    this.counts = new Uint32Array(capacity)
  }

  slot(hi, lo) {
    let index = (Math.imul(lo ^ (hi >>> 7), 0x9E3779B1) ^ hi) & this.mask
    while (this.counts[index] !== 0 && (this.his[index] !== hi || this.los[index] !== lo)) index = (index + 1) & this.mask
    return index
  }

  add(hi, lo, times = 1) {
    if ((this.size + 1) * 10 > this.capacity * 6) this.grow()
    const index = this.slot(hi, lo)
    if (this.counts[index] === 0) {
      this.his[index] = hi
      this.los[index] = lo
      this.size++
    }
    this.counts[index] += times
  }

  count(hi, lo) {
    return this.counts[this.slot(hi, lo)]
  }

  grow() {
    const { his, los, counts, capacity } = this
    this.allocate(capacity * 2)
    for (let i = 0; i < capacity; i++) {
      if (counts[i] === 0) continue
      const index = this.slot(his[i], los[i])
      this.his[index] = his[i]
      this.los[index] = los[i]
      this.counts[index] = counts[i]
    }
  }

  /** Number of positions counted at least `threshold` times. */
  atLeast(threshold) {
    let total = 0
    for (let i = 0; i < this.capacity; i++) if (this.counts[i] >= threshold) total++
    return total
  }
}

function halves(hex) {
  const padded = hex.padStart(16, '0')
  return [parseInt(padded.slice(0, 8), 16) >>> 0, parseInt(padded.slice(8), 16) >>> 0]
}

/** The hash of a position given as a FEN, as two 32-bit halves, the way `replay` hashes it. */
export function positionHash(fen) {
  return halves(new Chess(fen).hash())
}

/**
 * Builds the opening families lookup from the finder's names (FEN key → [ECO, name]):
 * a family is the part of the name before ":".
 * @param {Record<string, [string, string]>} names
 */
export function openingIndex(names) {
  const families = [...new Set(Object.values(names).map(([, name]) => name.split(':')[0].trim()))].sort()
  const byHash = new Map()
  for (const [key, [, name]] of Object.entries(names)) {
    byHash.set(new Chess(`${key} 0 1`).hash(), families.indexOf(name.split(':')[0].trim()))
  }
  return { families, byHash }
}

/**
 * Replays a game's plies. Returns the hash of the position after each ply (hi and lo halves
 * in turn; move counters ignored, transpositions equal) and, given `openings`, the family of
 * the last named position within the first `namePlies` plies (-1 if none).
 * @param {string[]} plies
 * @param {{ openings?: ReturnType<typeof openingIndex>, namePlies?: number }} [options]
 */
export function replay(plies, { openings, namePlies = 40 } = {}) {
  const chess = new Chess()
  const hashes = new Uint32Array(plies.length * 2)
  let opening = -1
  for (let i = 0; i < plies.length; i++) {
    try {
      chess.move(plies[i])
    }
    catch {
      return { hashes: hashes.subarray(0, i * 2), opening, error: `illegal move ${plies[i]} at ply ${i + 1}` }
    }
    const hex = chess.hash()
    const [hi, lo] = halves(hex)
    hashes[i * 2] = hi
    hashes[i * 2 + 1] = lo
    if (openings && i < namePlies) {
      const family = openings.byHash.get(hex)
      if (family !== undefined) opening = family
    }
  }
  return { hashes, opening }
}

/** The positions of a game, each once, for counting the book by games. */
export function distinctPositions(hashes) {
  const seen = new Set()
  const unique = []
  for (let i = 0; i < hashes.length; i += 2) {
    const key = `${hashes[i]}:${hashes[i + 1]}`
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(hashes[i], hashes[i + 1])
  }
  return Uint32Array.from(unique)
}

/**
 * The ply (1-based) whose resulting position is the first one out of the book, or 0 if the
 * game stays in it for all its replayed plies.
 * @param {Uint32Array} hashes
 * @param {(hi: number, lo: number) => boolean} inBook
 */
export function leaveBookPly(hashes, inBook) {
  for (let i = 0; i < hashes.length; i += 2) if (!inBook(hashes[i], hashes[i + 1])) return i / 2 + 1
  return 0
}

export const leaverOf = ply => (ply % 2 === 1 ? 'white' : 'black')
export const leavingMove = ply => Math.ceil(ply / 2)
