import { test } from 'node:test'
import assert from 'node:assert/strict'
import { toolFaults, toolsCoverageFaults } from './tool-content.mjs'

function page({ words = 400, faq = 3, title = 'Which chess opening should I play?', description = 'Seven questions.' } = {}) {
  const items = Array.from({ length: faq }, (_, index) => `  - q: "Question ${index}?"\n    a: "Answer ${index}."`).join('\n')
  return `---\ntitle: "${title}"\ndescription: "${description}"\nname: "Quiz"\nsummary: "One sentence."\nfaq:\n${items}\n---\n\n${Array.from({ length: words }, () => 'word').join(' ')}\n`
}

test('a tool page of 300 to 600 words with 3 to 5 questions passes', () => {
  assert.deepEqual(toolFaults('quiz.md', page()), [])
  assert.deepEqual(toolFaults('quiz.md', page({ words: 300, faq: 5 })), [])
})

test('a tool page outside 300 to 600 words fails with its count', () => {
  assert.match(toolFaults('quiz.md', page({ words: 299 })).join(), /299 words.*300 to 600/)
  assert.match(toolFaults('quiz.md', page({ words: 601 })).join(), /601 words/)
})

test('a tool page needs 3 to 5 questions', () => {
  assert.match(toolFaults('quiz.md', page({ faq: 2 })).join(), /2 questions, 3 to 5/)
  assert.match(toolFaults('quiz.md', page({ faq: 6 })).join(), /6 questions/)
})

test('a tool page keeps the title and description lengths of every page', () => {
  assert.match(toolFaults('quiz.md', page({ title: 'x'.repeat(60) })).join(), /title is/)
  assert.match(toolFaults('quiz.md', page({ description: 'x'.repeat(156) })).join(), /description is 156/)
})

test('every tool has its page in every language', () => {
  const present = { fr: ['quiz', 'finder', 'plan', 'elo'], en: ['quiz', 'finder', 'plan'] }
  assert.deepEqual(toolsCoverageFaults(present, ['fr', 'en'], ['quiz', 'finder', 'plan', 'elo']), ['content/tools/en/elo.md: missing, the elo tool has no page in en'])
})
