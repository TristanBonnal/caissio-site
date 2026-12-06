// Streaming reader for the lichess monthly PGN files (publish-opening-depth-study D4):
// pzstd framing, cutting a text at game boundaries, and parsing headers and the first plies.

const SKIPPABLE_MAGIC = 0x184D2A50
const HEADER = /^\[([A-Za-z0-9_]+) "(.*)"\]$/
const MOVE_NUMBER = /^\d+\.+/
const RESULT = /^(1-0|0-1|1\/2-1\/2|\*)$/
const NAG = /^\$\d+$/
const SAN = /^(?:[NBRQK]?[a-h]?[1-8]?x?[a-h][1-8](?:=[NBRQ])?|O-O(?:-O)?)[+#]?/
const ANNOTATION = /[!?]+$/

/**
 * Yields the zstd frames of a pzstd file (lichess's format), each one freed from the 12-byte
 * skippable frame that announces its size, so that each can be decompressed on its own.
 * @param {AsyncIterable<Buffer>} chunks
 */
export async function* pzstdFrames(chunks) {
  let pending = Buffer.alloc(0)
  for await (const chunk of chunks) {
    pending = pending.length ? Buffer.concat([pending, chunk]) : chunk
    let offset = 0
    while (pending.length - offset >= 12) {
      if (pending.readUInt32LE(offset) !== SKIPPABLE_MAGIC || pending.readUInt32LE(offset + 4) !== 4) {
        throw new Error(`not in the pzstd format at byte ${offset}: expected a 4-byte skippable frame`)
      }
      const size = pending.readUInt32LE(offset + 8)
      if (pending.length - offset - 12 < size) break
      yield pending.subarray(offset + 12, offset + 12 + size)
      offset += 12 + size
    }
    pending = pending.subarray(offset)
  }
  if (pending.length) throw new Error(`not in the pzstd format: ${pending.length} bytes left after the last frame`)
}

/**
 * Cuts a text after its last complete game: a game is complete once the next one has started.
 * @param {string} text
 */
export function splitCompleteGames(text) {
  const cut = text.lastIndexOf('\n\n[Event ')
  if (cut < 0) return { complete: '', rest: text }
  return { complete: text.slice(0, cut + 2), rest: text.slice(cut + 2) }
}

/**
 * Reads the moves of a movetext: SAN only, without comments, variations, annotations,
 * move numbers or result; keeps the first `maxPlies` and says whether more follow.
 * @param {string} movetext
 * @param {number} maxPlies
 */
export function readMoves(movetext, maxPlies) {
  const plies = []
  let more = false
  let text = movetext.replace(/\{[^}]*\}/g, ' ')
  while (text.includes('(')) {
    const stripped = text.replace(/\([^()]*\)/g, ' ')
    if (stripped === text) throw new Error('unbalanced variation')
    text = stripped
  }
  for (let token of text.split(/\s+/)) {
    if (!token) continue
    token = token.replace(MOVE_NUMBER, '')
    if (!token || NAG.test(token) || RESULT.test(token)) continue
    const san = token.replace(ANNOTATION, '')
    if (!SAN.test(san) || SAN.exec(san)[0] !== san) throw new Error(`unknown move "${token}"`)
    if (plies.length === maxPlies) {
      more = true
      break
    }
    plies.push(san)
  }
  return { plies, more }
}

/**
 * Parses the games of a PGN text. Yields `{ line, headers, plies, more }` for each game, or
 * `{ line, errorLine, error }` for a malformed one, then goes on from the next game.
 * @param {string} text
 * @param {{ firstLine?: number, maxPlies?: number }} [options]
 */
export function* parseGames(text, { firstLine = 1, maxPlies = 40 } = {}) {
  const lines = text.split('\n')
  let index = 0
  while (index < lines.length) {
    while (index < lines.length && lines[index].trim() === '') index++
    if (index >= lines.length) return
    const start = index
    const line = firstLine + start
    try {
      const headers = {}
      while (index < lines.length && lines[index].startsWith('[')) {
        const match = HEADER.exec(lines[index].trimEnd())
        if (!match) throw Object.assign(new Error(`malformed header ${lines[index].slice(0, 80)}`), { line: firstLine + index })
        headers[match[1]] = match[2]
        index++
      }
      if (index === start) throw Object.assign(new Error('expected a header'), { line })
      while (index < lines.length && lines[index].trim() === '') index++
      const movetext = []
      while (index < lines.length && lines[index].trim() !== '' && !lines[index].startsWith('[')) {
        movetext.push(lines[index])
        index++
      }
      let moves
      try {
        moves = readMoves(movetext.join(' '), maxPlies)
      }
      catch (error) {
        throw Object.assign(error, { line: firstLine + index - movetext.length })
      }
      const { plies, more } = moves
      yield { line, headers, plies, more }
    }
    catch (error) {
      yield { line, errorLine: error.line ?? line, error: error.message }
      index = Math.max(index, start + 1)
      while (index < lines.length && !lines[index].startsWith('[Event ')) index++
    }
  }
}
