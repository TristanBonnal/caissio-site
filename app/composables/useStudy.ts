import type { InjectionKey, Ref } from 'vue'
import type { StudyAggregates } from '~/utils/studyCharts'

// A study article (publish-opening-depth-study D6) names its aggregates file in its front
// matter; the page loads it and provides it to the ::study-chart and :study-value blocks.
export type Study = StudyAggregates & {
  study: string
  month: string
  counts: { gamesRead: number, kept: Record<string, number>, sampled: Record<string, number>, bookGames: number, bookPositions: number }
  definitions: Record<string, unknown>
  sensitivity: Record<string, { bookPositions: number, leavingMedian: { band: string, median: number | null }[], leaverScore: { band: string, score: number | null }[] }>
}

export const studyKey: InjectionKey<Ref<Study>> = Symbol('study')
/** Where an opening page's figures come from (opening-study-data D4): the study article's path in the page language. */
export const studySourceKey: InjectionKey<Ref<{ path: string }>> = Symbol('study-source')

const files = import.meta.glob<{ default: Study }>('../../content/data/*.json')

export async function loadStudy(name: string): Promise<Study> {
  const load = files[`../../content/data/${name}.json`]
  if (!load) throw new Error(`No aggregates file content/data/${name}.json`)
  return (await load()).default
}

/**
 * The part of a study an opening page shows (opening-study-data D4): its month, the overall
 * leaving figures its sentences may compare with, and its own repertoire's figures, so that the
 * page's payload does not carry the whole study.
 */
export function studyForRepertoire(study: Study, key: string): Study {
  const figures = study.repertoires?.[key]
  if (!figures) throw new Error(`The study ${study.study} ${study.month} has no figures for the repertoire "${key}"`)
  return { study: study.study, month: study.month, leaving: { all: study.leaving.all }, repertoires: { [key]: figures } } as unknown as Study
}

/** The CSV downloads of a study edition (D7), in the order the page lists them. */
export const studyCsvNames = ['leaving-the-book', 'leaver-score', 'openings', 'repertoires', 'sensitivity'] as const
export const studyCsvUrl = (study: Pick<Study, 'study' | 'month'>, name: string) => `/data/${study.study}/${study.month}/${name}.csv`

/** A value of the study by its path, such as leaving.blitz.3.median; undefined when absent. */
export function studyValue(study: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((value, part) => (value && typeof value === 'object' ? (value as Record<string, unknown>)[part] : undefined), study)
}
