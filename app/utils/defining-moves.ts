// The moves that define each opening, for its hub diagram: the position a player
// searching for it recognises (1.e4 c6 for the Caro-Kann). They must start one of the
// repertoire's chapters. A repertoire missing here falls back to the moves every
// chapter shares. Shared by the import (scripts/starters.mjs) and the hub's diagram alt
// text (seo-crawl-fixes D3).
export const definingMoves: Record<string, string> = {
  italian: 'e4 e5 Nf3 Nc6 Bc4',
  london: 'd4 d5 Bf4',
  ruy_lopez: 'e4 e5 Nf3 Nc6 Bb5',
  queens_gambit: 'd4 d5 c4',
  english: 'c4',
  e4_others: 'e4',
  caro_kann: 'e4 c6',
  queens_gambit_declined: 'd4 d5 c4 e6',
  sicilian: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6',
  french: 'e4 e6',
  open_games: 'e4 e5',
  slav: 'd4 d5 c4 c6',
}
