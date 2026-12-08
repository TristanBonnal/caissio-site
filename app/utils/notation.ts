// Moves in the page language's notation (add-opening-pages D4), as the app writes them:
// piece letters per language, move numbers, "3...Ff5" when a line resumes on Black.

const pieceLetters: Record<string, Record<string, string>> = {
  'fr': { K: 'R', Q: 'D', R: 'T', B: 'F', N: 'C' },
  'es': { K: 'R', Q: 'D', R: 'T', B: 'A', N: 'C' },
  'pt-br': { K: 'R', Q: 'D', R: 'T', B: 'B', N: 'C' },
  'de': { K: 'K', Q: 'D', R: 'T', B: 'L', N: 'S' },
}

/** A SAN move with the piece letters of [locale]; English letters for any other. */
export function localizeSan(san: string, locale: string): string {
  const letters = pieceLetters[locale]
  if (!letters) return san
  return san.replace(/[KQRBN]/g, letter => letters[letter] ?? letter)
}

/**
 * The moves [sans] with their numbers, the first one played after [startPly] plies:
 * "1.e4 c6 2.d4", or "3...Ff5 4.Cf3" when the line starts on Black's move.
 */
export function formatLine(sans: string[], { locale, startPly = 0 }: { locale: string, startPly?: number }): string {
  return sans.map((san, index) => {
    const ply = startPly + index
    const move = localizeSan(san, locale)
    const number = Math.floor(ply / 2) + 1
    if (ply % 2 === 0) return `${number}.${move}`
    return index === 0 ? `${number}...${move}` : move
  }).join(' ')
}
