import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { quizQuestions, recommend, parseAnswers, answersQuery } from '../app/utils/quiz.ts'

const starterKeys = new Set(JSON.parse(readFileSync('app/data/starters.json', 'utf8')).repertoires.map(repertoire => repertoire.key))

const base = { first: 'e4', style: 'any', theory: '1to3', rating: '1200to1599', control: 'rapid', e4: 'solid', d4: 'classical' }
const keysOf = answers => recommend({ ...base, ...answers }).map(item => item.key)

test('seven questions with three or four answers each', () => {
  assert.equal(quizQuestions.length, 7)
  for (const question of quizQuestions) assert.ok(question.answers.length >= 3 && question.answers.length <= 4, question.id)
})

test('little theory, quiet positions and 1.d4 lead to the London System', () => {
  const [white] = recommend({ ...base, first: 'd4', style: 'quiet', theory: 'under1' })
  assert.deepEqual(white, { slot: 'white', key: 'london', rule: 'whiteLondon' })
})

test('1.d4 in blitz leads to the London System, otherwise to the Queen\'s Gambit', () => {
  assert.equal(keysOf({ first: 'd4', style: 'sharp', theory: '3plus', control: 'blitz' })[0], 'london')
  assert.equal(keysOf({ first: 'd4', style: 'sharp', theory: '1to3', control: 'classical' })[0], 'queens_gambit')
})

test('1.e4 leads to the Italian Game, with Alapin and Advance for the other replies', () => {
  const result = recommend({ ...base, first: 'e4', theory: 'under1' })
  assert.deepEqual(result.slice(0, 2).map(item => item.key), ['italian', 'e4_others'])
  assert.equal(result[1].slot, 'whiteOthers')
})

test('1.e4 with time for theory and no taste for sharp play leads to the Ruy Lopez, with Alapin and Advance', () => {
  assert.deepEqual(keysOf({ first: 'e4', theory: '3plus', style: 'quiet' }).slice(0, 2), ['ruy_lopez', 'e4_others'])
  assert.equal(keysOf({ first: 'e4', theory: '3plus', style: 'sharp' })[0], 'italian')
})

test('1.c4 or 1.Nf3 leads to the English Opening, without Alapin and Advance', () => {
  const keys = keysOf({ first: 'flank' })
  assert.equal(keys[0], 'english')
  assert.equal(keys.includes('e4_others'), false)
})

test('a player not sure of their first move gets the Italian Game below 1600 and the London System above', () => {
  assert.equal(keysOf({ first: 'unsure', rating: 'under1200' })[0], 'italian')
  assert.equal(keysOf({ first: 'unsure', rating: '1200to1599' })[0], 'italian')
  assert.equal(keysOf({ first: 'unsure', rating: '1600to1999' })[0], 'london')
  assert.equal(keysOf({ first: 'unsure', rating: '2000plus' })[0], 'london')
})

test('against 1.e4, by the answer wanted and the time for theory', () => {
  const againstE4 = answers => recommend({ ...base, first: 'd4', ...answers }).find(item => item.slot === 'e4').key
  assert.equal(againstE4({ e4: 'imbalance', theory: '3plus' }), 'sicilian')
  assert.equal(againstE4({ e4: 'imbalance', theory: '1to3' }), 'open_games')
  assert.equal(againstE4({ e4: 'solid' }), 'caro_kann')
  assert.equal(againstE4({ e4: 'chain' }), 'french')
  assert.equal(againstE4({ e4: 'open' }), 'open_games')
})

test('against 1.d4, by the answer wanted and the time for theory', () => {
  const againstD4 = answers => recommend({ ...base, ...answers }).find(item => item.slot === 'd4').key
  assert.equal(againstD4({ d4: 'solid' }), 'slav')
  assert.equal(againstD4({ d4: 'classical' }), 'queens_gambit_declined')
  assert.equal(againstD4({ d4: 'any', theory: 'under1' }), 'slav')
  assert.equal(againstD4({ d4: 'any', theory: '3plus' }), 'queens_gambit_declined')
})

test('the spec\'s London, Caro-Kann and Slav result, in that order', () => {
  assert.deepEqual(keysOf({ first: 'd4', style: 'quiet', theory: 'under1', e4: 'solid', d4: 'solid' }), ['london', 'caro_kann', 'slav'])
})

test('every combination of answers reaches a White, an against-1.e4 and an against-1.d4 recommendation among the 12', () => {
  let combinations = [{}]
  for (const question of quizQuestions) {
    combinations = combinations.flatMap(answers => question.answers.map(answer => ({ ...answers, [question.id]: answer })))
  }
  assert.equal(combinations.length, 4 * 3 * 3 * 4 * 3 * 4 * 3)
  for (const answers of combinations) {
    const result = recommend(answers)
    assert.deepEqual(result.filter(item => item.slot !== 'whiteOthers').map(item => item.slot), ['white', 'e4', 'd4'], JSON.stringify(answers))
    for (const item of result) assert.ok(starterKeys.has(item.key), item.key)
    const white = result[0].key
    assert.equal(result.some(item => item.key === 'e4_others'), white === 'italian' || white === 'ruy_lopez')
  }
})

test('answers go to the URL query and come back from it', () => {
  const query = answersQuery(base)
  assert.deepEqual(query, base)
  assert.deepEqual(parseAnswers(query), base)
})

test('an incomplete or unknown answer in the URL gives no result', () => {
  assert.equal(parseAnswers({ ...base, d4: undefined }), null)
  assert.equal(parseAnswers({ ...base, style: 'wild' }), null)
  assert.equal(parseAnswers({ ...base, first: ['e4', 'd4'] }), null)
})
