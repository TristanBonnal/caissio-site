// Aggregates of the opening depth study (publish-opening-depth-study D3): only counts, quantiles
// and percentages, every cell under the thin-cell threshold reported as "too few games".
import { leaverOf, leavingMove } from './book.mjs'
import { BANDS, SPEEDS, THIN_CELL, quantiles, ratingBand, sameLevel, wilson } from './stats.mjs'

const MAX_MOVE = 20
const percent = value => Math.round(value * 1000) / 10

/**
 * @typedef {{ speed: string, whiteElo: number, blackElo: number, result: number, opening: number, leavePly: number, hashes?: Uint32Array }} StudyGame
 * @typedef {{ key: string, side: 'white' | 'black', fen: string, ply: number, hi: number, lo: number }} Repertoire
 * @param {Iterable<StudyGame>} games
 * @param {{ families: string[], thin?: number, top?: number, repertoires?: Repertoire[] }} options
 */
export function summarize(games, { families, thin = THIN_CELL, top = 10, repertoires }) {
  const groups = [...SPEEDS, 'all']
  const histograms = Object.fromEntries(groups.map(group => [group, BANDS.map(() => new Array(MAX_MOVE + 2).fill(0))]))
  const leavers = Object.fromEntries(groups.map(group => [group, BANDS.map(() => ({ n: 0, score: 0 }))]))
  const openings = BANDS.map(() => ({ n: 0, families: new Map() }))
  // Per repertoire and band (opening-study-data D2): games reaching its position, the side's
  // score in them, and the histogram of the move where they leave the book.
  const reached = (repertoires ?? []).map(() => BANDS.map(() => ({ n: 0, score: 0, histogram: new Array(MAX_MOVE + 2).fill(0) })))

  for (const game of games) {
    const band = ratingBand(game.whiteElo, game.blackElo)
    const move = game.leavePly === 0 ? MAX_MOVE + 1 : Math.min(leavingMove(game.leavePly), MAX_MOVE + 1)
    for (const group of [game.speed, 'all']) {
      histograms[group][band][move]++
      if (game.leavePly > 0 && sameLevel(game.whiteElo, game.blackElo)) {
        const cell = leavers[group][band]
        cell.n++
        cell.score += leaverOf(game.leavePly) === 'white' ? game.result : 1 - game.result
      }
    }
    const cell = openings[band]
    cell.n++
    if (game.opening >= 0) {
      const family = cell.families.get(game.opening) ?? { n: 0, white: 0 }
      family.n++
      family.white += game.result
      cell.families.set(game.opening, family)
    }
    if (repertoires && game.hashes) {
      const { hashes } = game
      repertoires.forEach((repertoire, index) => {
        for (let i = 0; i < hashes.length; i += 2) {
          if (hashes[i] !== repertoire.hi || hashes[i + 1] !== repertoire.lo) continue
          const counts = reached[index][band]
          counts.n++
          counts.score += repertoire.side === 'white' ? game.result : 1 - game.result
          counts.histogram[move]++
          return
        }
      })
    }
  }

  const tooFew = (band, n) => (n < thin ? { band, n, tooFew: true } : null)
  return {
    leaving: Object.fromEntries(groups.map(group => [group, histograms[group].map((histogram, index) => {
      const band = BANDS[index]
      const n = histogram.reduce((sum, count) => sum + count, 0)
      return tooFew(band, n) ?? { band, n, ...quantiles(histogram), stillInBook: percent(histogram[MAX_MOVE + 1] / n) }
    })])),
    leaverScore: Object.fromEntries(groups.map(group => [group, leavers[group].map(({ n, score }, index) => {
      const band = BANDS[index]
      if (n < thin) return { band, n, tooFew: true }
      const [low, high] = wilson(score, n)
      return { band, n, score: percent(score / n), low: percent(low), high: percent(high) }
    })])),
    openings: openings.map(({ n, families: counts }, index) => ({
      band: BANDS[index],
      n,
      top: n < thin
        ? []
        : [...counts.entries()]
            .filter(([, family]) => family.n >= thin)
            .sort(([a, x], [b, y]) => y.n - x.n || families[a].localeCompare(families[b]))
            .slice(0, top)
            .map(([family, { n: games, white }]) => ({ name: families[family], n: games, share: percent(games / n), whiteScore: percent(white / games) })),
      ...(n < thin ? { tooFew: true } : {}),
    })),
    ...(repertoires
      ? {
          repertoires: Object.fromEntries(repertoires.map(({ key, side, fen, ply }, index) => [key, {
            side,
            fen,
            ply,
            bands: reached[index].map(({ n, score, histogram }, band) => {
              if (n < thin) return { band: BANDS[band], n, tooFew: true }
              const [low, high] = wilson(score, n)
              return {
                band: BANDS[band],
                n,
                share: percent(n / openings[band].n),
                score: percent(score / n),
                low: percent(low),
                high: percent(high),
                ...quantiles(histogram),
                stillInBook: percent(histogram[MAX_MOVE + 1] / n),
              }
            }),
          }])),
        }
      : {}),
  }
}
