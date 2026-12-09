// CSV downloads of the opening depth study (publish-opening-depth-study D7): one file per table,
// each opening with its license (CC BY 4.0), the credit to the lichess database, the month and
// the URL of the definitions.

const field = (value) => {
  if (value === undefined || value === null) return ''
  const text = String(value)
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}
const row = values => values.map(field).join(',')
const TOO_FEW = 'too few games'

/**
 * @param {any} aggregates the study's aggregates file
 * @param {{ definitionsUrl: string }} options
 * @returns {Record<string, string>} file name → content
 */
export function studyCsvFiles(aggregates, { definitionsUrl }) {
  const header = [
    '# License: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), credit "Caïssio, caissio.app"',
    '# Source: lichess.org open database (CC0), https://database.lichess.org/',
    `# Month: ${aggregates.month}`,
    `# Definitions: ${definitionsUrl}`,
  ]
  const file = (columns, rows) => `${[...header, row(columns), ...rows.map(row)].join('\n')}\n`

  const leaving = Object.entries(aggregates.leaving).flatMap(([speed, cells]) => cells.map(cell => cell.tooFew
    ? [speed, cell.band, cell.n, null, null, null, null, TOO_FEW]
    : [speed, cell.band, cell.n, cell.q1, cell.median, cell.q3, cell.stillInBook, null]))
  const scores = Object.entries(aggregates.leaverScore).flatMap(([group, cells]) => cells.map(cell => cell.tooFew
    ? [group, cell.band, cell.n, null, null, null, TOO_FEW]
    : [group, cell.band, cell.n, cell.score, cell.low, cell.high, null]))
  const openings = aggregates.openings.flatMap(cell => cell.top.map(family => [cell.band, cell.n, family.name, family.n, family.share, family.whiteScore]))
  // One row per repertoire and band (opening-study-data D3), in editions that count them.
  const repertoires = Object.entries(aggregates.repertoires ?? {}).flatMap(([key, { side, fen, bands }]) => bands.map((cell, index) => {
    const start = [key, side, fen, cell.band, aggregates.openings[index].n, cell.n]
    return cell.tooFew
      ? [...start, null, null, null, null, null, null, null, null, TOO_FEW]
      : [...start, cell.share, cell.score, cell.low, cell.high, cell.q1, cell.median, cell.q3, cell.stillInBook, null]
  }))
  const sensitivity = Object.entries(aggregates.sensitivity).flatMap(([threshold, result]) => result.leavingMedian.map((cell, index) => [
    threshold, result.bookPositions, cell.band, cell.median, result.leaverScore[index]?.score,
  ]))

  return {
    'leaving-the-book.csv': file(['speed', 'rating_band', 'games', 'q1_move', 'median_move', 'q3_move', 'still_in_book_pct', 'note'], leaving),
    'leaver-score.csv': file(['speed', 'rating_band', 'same_level_games_leaving_book', 'leaver_score_pct', 'ci95_low_pct', 'ci95_high_pct', 'note'], scores),
    'openings.csv': file(['rating_band', 'band_games', 'opening_family', 'games', 'share_pct', 'white_score_pct'], openings),
    ...(aggregates.repertoires
      ? { 'repertoires.csv': file(['repertoire', 'side', 'position_fen', 'rating_band', 'band_games', 'games', 'share_pct', 'side_score_pct', 'ci95_low_pct', 'ci95_high_pct', 'q1_move', 'median_move', 'q3_move', 'still_in_book_pct', 'note'], repertoires) }
      : {}),
    'sensitivity.csv': file(['book_threshold', 'book_positions', 'rating_band', 'median_move', 'leaver_score_pct'], sensitivity),
  }
}
