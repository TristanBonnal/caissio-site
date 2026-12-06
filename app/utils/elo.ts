// The Elo calculator (add-free-tools D5), by the FIDE Rating Regulations effective from 1 March
// 2024, as amended from 1 October 2025: tables 8.1.1 and 8.1.2, rules 8.3.1 to 8.3.4. Pure, so
// that node --test checks it (scripts/elo.test.mjs).

export const fideEdition = { effective: '2024-03-01', amended: '2025-10-01' }

// Table 8.1.2: the upper bound of each rating difference band, and the higher rated player's
// expected score in hundredths; the lower rated player's is 100 minus it.
const expectedBands: [number, number][] = [
  [3, 50], [10, 51], [17, 52], [25, 53], [32, 54], [39, 55], [46, 56], [53, 57], [61, 58], [68, 59],
  [76, 60], [83, 61], [91, 62], [98, 63], [106, 64], [113, 65], [121, 66], [129, 67], [137, 68], [145, 69],
  [153, 70], [162, 71], [170, 72], [179, 73], [188, 74], [197, 75], [206, 76], [215, 77], [225, 78], [235, 79],
  [245, 80], [256, 81], [267, 82], [278, 83], [290, 84], [302, 85], [315, 86], [328, 87], [344, 88], [357, 89],
  [374, 90], [391, 91], [411, 92], [432, 93], [456, 94], [484, 95], [517, 96], [559, 97], [619, 98], [735, 99],
]

// Table 8.1.1: the rating difference for a score of 0.50 to 1.00, by hundredths; mirrored below 0.50.
const differences = [
  0, 7, 14, 21, 29, 36, 43, 50, 57, 65, 72, 80, 87, 95, 102, 110, 117, 125, 133, 141, 149, 158, 166, 175, 184,
  193, 202, 211, 220, 230, 240, 251, 262, 273, 284, 296, 309, 322, 336, 351, 366, 383, 401, 422, 444, 470, 501,
  538, 589, 677, 800,
]

/** 8.3.1: a difference over 400 points counts as 400, for players rated under 2650. */
const cappedFrom = 2650
const cap = 400

function expectedHundredths(rating: number, opponent: number) {
  const raw = Math.abs(rating - opponent)
  const difference = rating < cappedFrom ? Math.min(raw, cap) : raw
  const higher = expectedBands.find(([upTo]) => difference <= upTo)?.[1] ?? 100
  return rating >= opponent ? higher : 100 - higher
}

/** The expected score of a player rated [rating] against [opponent], from table 8.1.2. */
export function expectedScore(rating: number, opponent: number) {
  return expectedHundredths(rating, opponent) / 100
}

export interface KConditions {
  rating: number
  fewerThan30Games: boolean
  under18: boolean
  reached2400: boolean
}

/** 8.3.3: 40 for a new player or a player under 18 rated under 2300, 10 once 2400 was reached, else 20. */
export function kFactor({ rating, fewerThan30Games, under18, reached2400 }: KConditions) {
  if (fewerThan30Games || (under18 && rating < 2300)) return 40
  if (reached2400) return 10
  return 20
}

/** 8.3.3: when K times the number of games exceeds 700, K is the largest whole number keeping it within 700. */
export function effectiveK(k: number, games: number) {
  return k * games > 700 ? Math.floor(700 / games) : k
}

export interface Game {
  opponent: number
  /** 1, 0.5 or 0. */
  score: number
}

export interface EloInput {
  rating: number
  k: number
  games: Game[]
}

const roundHalfAwayFromZero = (value: number) => Math.sign(value) * Math.round(Math.abs(value))

/** 8.3.2 and 8.3.4: each game's expected score and change, then the total change rounded once. */
export function ratingResult({ rating, k, games }: EloInput) {
  const usedK = effectiveK(k, games.length)
  const perGame = games.map((game) => {
    const expected = expectedHundredths(rating, game.opponent)
    const delta = Math.round(game.score * 100) - expected
    return { ...game, expected: expected / 100, delta, change: delta * usedK / 100 }
  })
  const deltaHundredths = perGame.reduce((sum, game) => sum + game.delta, 0)
  const change = roundHalfAwayFromZero(deltaHundredths * usedK / 100)
  return {
    k: usedK,
    games: perGame.map(({ delta: _delta, ...game }) => game),
    score: games.reduce((sum, game) => sum + game.score, 0),
    expected: perGame.reduce((sum, game) => sum + game.expected * 100, 0) / 100,
    change,
    newRating: rating + change,
  }
}

/** Table 8.1.1: the rating difference for a percentage score, rounded to the hundredth. */
export function scoreToDifference(fraction: number) {
  const hundredths = Math.round(fraction * 100)
  return hundredths >= 50 ? differences[hundredths - 50]! : -differences[50 - hundredths]!
}

/** The performance: the opponents' average rating plus the difference for the score (Ra + dp). */
export function performanceRating(games: Game[]) {
  if (!games.length) return null
  const average = games.reduce((sum, game) => sum + game.opponent, 0) / games.length
  const score = games.reduce((sum, game) => sum + game.score, 0)
  return Math.round(average + scoreToDifference(score / games.length))
}

export const kChoices = [40, 20, 10]
export const scoreChoices = [1, 0.5, 0]
export const ratingRange = { min: 1400, max: 3000 }

const isRating = (value: number) => Number.isInteger(value) && value >= ratingRange.min && value <= ratingRange.max
// Results in the URL: w(in), d(raw), l(oss), as in "1850w.1700d".
const resultLetters: Record<string, number> = { w: 1, d: 0.5, l: 0 }
const letterOf = (score: number) => Object.keys(resultLetters).find(letter => resultLetters[letter] === score)!

export function eloQuery({ rating, k, games }: EloInput): Record<string, string> {
  return { rating: String(rating), k: String(k), games: games.map(game => `${game.opponent}${letterOf(game.score)}`).join('.') }
}

/** The calculator's input read from a URL query, or null unless every value is valid. */
export function parseEloQuery(query: Record<string, unknown>): EloInput | null {
  if (typeof query.rating !== 'string' || typeof query.k !== 'string' || typeof query.games !== 'string') return null
  const rating = Number(query.rating)
  const k = Number(query.k)
  if (!isRating(rating) || !kChoices.includes(k)) return null
  const games: Game[] = []
  for (const token of query.games ? query.games.split('.') : []) {
    const match = /^(\d{4})([wdl])$/.exec(token)
    if (!match || !isRating(Number(match[1]))) return null
    games.push({ opponent: Number(match[1]), score: resultLetters[match[2]!]! })
  }
  return { rating, k, games }
}
