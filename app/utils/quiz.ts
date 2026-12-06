// "Which chess opening should I play?" (add-free-tools D2): seven questions and the rule table
// reviewed by the maintainer, first match wins. Pure, so that node --test checks it
// (scripts/quiz.test.mjs). Every recommendation is a ready-made repertoire key of the app.

export const quizQuestions = [
  { id: 'first', answers: ['e4', 'd4', 'flank', 'unsure'] },
  { id: 'style', answers: ['sharp', 'quiet', 'any'] },
  { id: 'theory', answers: ['under1', '1to3', '3plus'] },
  { id: 'rating', answers: ['under1200', '1200to1599', '1600to1999', '2000plus'] },
  { id: 'control', answers: ['blitz', 'rapid', 'classical'] },
  { id: 'e4', answers: ['imbalance', 'solid', 'chain', 'open'] },
  { id: 'd4', answers: ['solid', 'classical', 'any'] },
] as const

export type QuestionId = typeof quizQuestions[number]['id']
export type Answers = Record<QuestionId, string>

/** Where a recommendation sits in the result: White, its complement for 1.e4, then Black's two answers. */
export type QuizSlot = 'white' | 'whiteOthers' | 'e4' | 'd4'

export interface Recommendation {
  slot: QuizSlot
  key: string
  /** The rule that chose it, which names the reason shown with it. */
  rule: string
}

interface Rule {
  rule: string
  key: string
  when: (answers: Answers) => boolean
}

const whiteRules: Rule[] = [
  { rule: 'whiteLondon', key: 'london', when: a => a.first === 'd4' && (a.theory === 'under1' || a.style === 'quiet' || a.control === 'blitz') },
  { rule: 'whiteQueensGambit', key: 'queens_gambit', when: a => a.first === 'd4' },
  { rule: 'whiteRuyLopez', key: 'ruy_lopez', when: a => a.first === 'e4' && a.theory === '3plus' && a.style !== 'sharp' },
  { rule: 'whiteItalian', key: 'italian', when: a => a.first === 'e4' },
  { rule: 'whiteEnglish', key: 'english', when: a => a.first === 'flank' },
  { rule: 'whiteUnsureItalian', key: 'italian', when: a => a.rating === 'under1200' || a.rating === '1200to1599' },
  { rule: 'whiteUnsureLondon', key: 'london', when: () => true },
]

const againstE4Rules: Rule[] = [
  { rule: 'e4Sicilian', key: 'sicilian', when: a => a.e4 === 'imbalance' && a.theory === '3plus' },
  { rule: 'e4OpenGamesSharp', key: 'open_games', when: a => a.e4 === 'imbalance' },
  { rule: 'e4CaroKann', key: 'caro_kann', when: a => a.e4 === 'solid' },
  { rule: 'e4French', key: 'french', when: a => a.e4 === 'chain' },
  { rule: 'e4OpenGames', key: 'open_games', when: () => true },
]

const againstD4Rules: Rule[] = [
  { rule: 'd4Slav', key: 'slav', when: a => a.d4 === 'solid' },
  { rule: 'd4Qgd', key: 'queens_gambit_declined', when: a => a.d4 === 'classical' },
  { rule: 'd4SlavLittleTheory', key: 'slav', when: a => a.theory === 'under1' },
  { rule: 'd4QgdDefault', key: 'queens_gambit_declined', when: () => true },
]

// White repertoires that cover 1...e5 only: "1.e4: Alapin and Advance" answers the rest.
const onlyAgainstE5 = new Set(['italian', 'ruy_lopez'])

function firstMatch(rules: Rule[], answers: Answers, slot: QuizSlot): Recommendation {
  const { rule, key } = rules.find(candidate => candidate.when(answers))!
  return { slot, key, rule }
}

export function recommend(answers: Answers): Recommendation[] {
  const white = firstMatch(whiteRules, answers, 'white')
  return [
    white,
    ...(onlyAgainstE5.has(white.key) ? [{ slot: 'whiteOthers' as const, key: 'e4_others', rule: 'whiteOthers' }] : []),
    firstMatch(againstE4Rules, answers, 'e4'),
    firstMatch(againstD4Rules, answers, 'd4'),
  ]
}

/** The answers read from a URL query, or null unless all seven are there and known. */
export function parseAnswers(query: Record<string, unknown>): Answers | null {
  const answers: Partial<Answers> = {}
  for (const question of quizQuestions) {
    const value = query[question.id]
    if (typeof value !== 'string' || !(question.answers as readonly string[]).includes(value)) return null
    answers[question.id] = value
  }
  return answers as Answers
}

export function answersQuery(answers: Answers): Record<string, string> {
  return Object.fromEntries(quizQuestions.map(question => [question.id, answers[question.id]]))
}
