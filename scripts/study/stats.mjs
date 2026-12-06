// Filters and statistics of the opening depth study (publish-opening-depth-study D1-D3).

export const SPEEDS = ['blitz', 'rapid', 'classical']
export const BANDS = ['under 1000', '1000-1199', '1200-1399', '1400-1599', '1600-1799', '1800-1999', '2000-2199', '2200 and above']
export const THIN_CELL = 2000
export const MIN_PLIES = 20
const SPEED = /^(?:Rated )?(Blitz|Rapid|Classical)\b/
const RESULTS = { '1-0': 1, '0-1': 0, '1/2-1/2': 0.5 }
const ABNORMAL = new Set(['Abandoned', 'Rules infraction', 'Unterminated'])

/** The speed of a game from lichess's Event header: blitz, rapid, classical, or null. */
export function speedOf(event) {
  const match = SPEED.exec(event ?? '')
  return match ? match[1].toLowerCase() : null
}

/**
 * The study's record of a parsed game, or null when the filters drop it: rated blitz, rapid
 * or classical, both ratings, a normal result, at least 10 moves (20 plies).
 */
export function keepGame({ headers, plies, more }) {
  const speed = speedOf(headers.Event)
  if (!speed) return null
  const whiteElo = Number.parseInt(headers.WhiteElo, 10)
  const blackElo = Number.parseInt(headers.BlackElo, 10)
  if (!Number.isFinite(whiteElo) || !Number.isFinite(blackElo)) return null
  const result = RESULTS[headers.Result]
  if (result === undefined || ABNORMAL.has(headers.Termination)) return null
  if (plies.length < MIN_PLIES && !more) return null
  return { speed, whiteElo, blackElo, result }
}

/** Index in BANDS of the average of both ratings. */
export function ratingBand(whiteElo, blackElo) {
  const average = (whiteElo + blackElo) / 2
  if (average < 1000) return 0
  return Math.min(BANDS.length - 1, 1 + Math.floor((average - 1000) / 200))
}

export const sameLevel = (whiteElo, blackElo) => Math.abs(whiteElo - blackElo) <= 100

/** 95 % Wilson interval of a score (wins plus half the draws) over n games, as fractions. */
export function wilson(score, n, z = 1.96) {
  const p = score / n
  const z2 = z * z
  const denominator = 1 + z2 / n
  const centre = (p + z2 / (2 * n)) / denominator
  const half = (z * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n))) / denominator
  return [Math.max(0, centre - half), Math.min(1, centre + half)]
}

/** First quartile, median and third quartile of a histogram (index = value), or null if empty. */
export function quantiles(histogram) {
  const n = histogram.reduce((sum, count) => sum + count, 0)
  if (n === 0) return null
  const at = p => {
    const rank = Math.max(1, Math.ceil(p * n))
    let cumulative = 0
    for (let value = 0; value < histogram.length; value++) {
      cumulative += histogram[value]
      if (cumulative >= rank) return value
    }
    return histogram.length - 1
  }
  return { q1: at(0.25), median: at(0.5), q3: at(0.75) }
}

/** The game id at the end of lichess's Site header. */
export const gameId = site => site.slice(site.lastIndexOf('/') + 1)

/** Fixed sample: a game is in it when the FNV-1a hash of its id is a multiple of k. */
export function isSampled(id, k) {
  let hash = 0x811C9DC5
  for (let i = 0; i < id.length; i++) hash = Math.imul(hash ^ id.charCodeAt(i), 0x01000193)
  return (hash >>> 0) % k === 0
}
