export type ScreenName = 'home' | 'learn' | 'tree' | 'rep' | 'stats' | 'game' | 'themes'

export const screenSizes: Record<ScreenName, { width: number, height: number }> = {
  home: { width: 800, height: 1533 },
  learn: { width: 800, height: 1533 },
  tree: { width: 800, height: 1533 },
  rep: { width: 800, height: 1533 },
  stats: { width: 800, height: 1533 },
  game: { width: 800, height: 1533 },
  themes: { width: 1080, height: 940 },
}

export const screenLocales: Record<string, ScreenName[]> = {
  fr: ['home', 'learn', 'tree', 'rep', 'stats', 'game', 'themes'],
  en: ['home', 'learn', 'tree', 'rep', 'stats', 'game', 'themes'],
}

export const fallbackScreenLocale = 'en'

export type FeatureVisual = { kind: 'phone', screen: ScreenName } | { kind: 'wide', screen: ScreenName } | { kind: 'icon', icon: 'starters' | 'private' }

export interface Feature {
  id: 'training' | 'learning' | 'repertoire' | 'starters' | 'explorer' | 'games' | 'stats' | 'themes' | 'private'
  visual: FeatureVisual
  proBulletIndexes: number[]
}

// Mirrors the app repo: openspec/specs/pro-subscription/spec.md (Free core, Pro modes, stats, audit, sparring, palettes).
export const features: Feature[] = [
  { id: 'training', visual: { kind: 'phone', screen: 'home' }, proBulletIndexes: [] },
  { id: 'learning', visual: { kind: 'phone', screen: 'learn' }, proBulletIndexes: [] },
  { id: 'repertoire', visual: { kind: 'phone', screen: 'rep' }, proBulletIndexes: [] },
  { id: 'starters', visual: { kind: 'icon', icon: 'starters' }, proBulletIndexes: [] },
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
  { id: 'learningStats', free: 'included', pro: 'included' },
  { id: 'boards', free: 'included', pro: 'included' },
  { id: 'themes', free: 'text', pro: 'text' },
  { id: 'hard', free: 'excluded', pro: 'included' },
  { id: 'forgotten', free: 'excluded', pro: 'included' },
  { id: 'preparation', free: 'excluded', pro: 'included' },
  { id: 'gameStats', free: 'excluded', pro: 'included' },
  { id: 'summary', free: 'excluded', pro: 'included' },
  { id: 'audit', free: 'excluded', pro: 'included' },
  { id: 'sparring', free: 'excluded', pro: 'included' },
]

export const heroScreens: ScreenName[] = ['home', 'learn', 'stats']
