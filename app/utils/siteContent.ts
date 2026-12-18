export type ScreenName = 'home' | 'learn' | 'tree' | 'rep' | 'stats' | 'game' | 'endgame' | 'themes'

// The app's screens in the Galaxy S26's full screen, bars drawn (scripts/import-screens.mjs).
const phone = { width: 1080, height: 2340 }

export const screenSizes: Record<ScreenName, { width: number, height: number }> = {
  home: phone,
  learn: phone,
  tree: phone,
  rep: phone,
  stats: phone,
  game: phone,
  endgame: phone,
  themes: { width: 1080, height: 940 },
}

const allScreens: ScreenName[] = ['home', 'learn', 'tree', 'rep', 'stats', 'game', 'endgame', 'themes']

export const screenLocales: Record<string, ScreenName[]> = {
  'fr': allScreens,
  'en': allScreens,
  'es': allScreens,
  'pt-br': allScreens,
}

export const fallbackScreenLocale = 'en'

export type FeatureVisual = { kind: 'phone', screen: ScreenName } | { kind: 'wide', screen: ScreenName } | { kind: 'icon', icon: 'starters' | 'private' | 'gamesSchedule' }

export interface Feature {
  id: 'training' | 'gamesSchedule' | 'learning' | 'repertoire' | 'starters' | 'endgames' | 'explorer' | 'games' | 'stats' | 'themes' | 'private'
  visual: FeatureVisual
  proBulletIndexes: number[]
}

// Mirrors the app repo: openspec/specs/pro-subscription/spec.md (Free core, Pro modes, stats, audit, sparring, palettes).
export const features: Feature[] = [
  { id: 'training', visual: { kind: 'phone', screen: 'home' }, proBulletIndexes: [] },
  // Mirrors the app repo: openspec/specs/srs-scheduling/spec.md ("Moves found or missed in games"), free.
  { id: 'gamesSchedule', visual: { kind: 'icon', icon: 'gamesSchedule' }, proBulletIndexes: [] },
  { id: 'learning', visual: { kind: 'phone', screen: 'learn' }, proBulletIndexes: [] },
  { id: 'repertoire', visual: { kind: 'phone', screen: 'rep' }, proBulletIndexes: [] },
  { id: 'starters', visual: { kind: 'icon', icon: 'starters' }, proBulletIndexes: [] },
  // Mirrors the app repo: openspec/specs/endgame-training/spec.md and pro-subscription ("Pro endgames").
  { id: 'endgames', visual: { kind: 'phone', screen: 'endgame' }, proBulletIndexes: [3] },
  { id: 'explorer', visual: { kind: 'phone', screen: 'tree' }, proBulletIndexes: [2, 3] },
  { id: 'games', visual: { kind: 'phone', screen: 'game' }, proBulletIndexes: [2, 3] },
  { id: 'stats', visual: { kind: 'phone', screen: 'stats' }, proBulletIndexes: [1, 2] },
  { id: 'themes', visual: { kind: 'wide', screen: 'themes' }, proBulletIndexes: [] },
  { id: 'private', visual: { kind: 'icon', icon: 'private' }, proBulletIndexes: [] },
]

export type PlanCell = 'included' | 'excluded' | 'text'

export interface ComparisonRow {
  id: string
  free: PlanCell
  pro: PlanCell
}

// Mirrors the app repo: openspec/specs/pro-subscription/spec.md ("Free core", "Pro features listed").
export const comparisonRows: ComparisonRow[] = [
  { id: 'daily', free: 'text', pro: 'text' },
  { id: 'recent', free: 'included', pro: 'included' },
  { id: 'repertoires', free: 'included', pro: 'included' },
  { id: 'starters', free: 'included', pro: 'included' },
  { id: 'explorer', free: 'included', pro: 'included' },
  { id: 'games', free: 'included', pro: 'included' },
  { id: 'gamesSchedule', free: 'included', pro: 'included' },
  { id: 'learningStats', free: 'included', pro: 'included' },
  { id: 'boards', free: 'included', pro: 'included' },
  { id: 'themes', free: 'text', pro: 'text' },
  { id: 'endgames', free: 'text', pro: 'text' },
  { id: 'hard', free: 'excluded', pro: 'included' },
  { id: 'forgotten', free: 'excluded', pro: 'included' },
  { id: 'preparation', free: 'excluded', pro: 'included' },
  { id: 'gameStats', free: 'excluded', pro: 'included' },
  { id: 'summary', free: 'excluded', pro: 'included' },
  { id: 'audit', free: 'excluded', pro: 'included' },
  { id: 'sparring', free: 'excluded', pro: 'included' },
]

export const heroScreens: ScreenName[] = ['home', 'learn', 'stats']
