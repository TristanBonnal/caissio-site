import { test } from 'node:test'
import assert from 'node:assert/strict'
import { checkFeedback, feedbackOutcome, feedbackSourcePage } from '../app/utils/feedback.ts'

test('the source page is the route the visitor came from, without its query or fragment, only when it is a path of the site', () => {
  assert.equal(feedbackSourcePage('/es/blog/'), '/es/blog/')
  assert.equal(feedbackSourcePage('/es/blog/?x=1#top'), '/es/blog/')
  assert.equal(feedbackSourcePage('/#faq'), '/')
  for (const from of [undefined, null, 42, '', 'https://evil.example/', '//evil.example/', '//evil.example/?x', '/a b', '?x=1']) {
    assert.equal(feedbackSourcePage(from), '', String(from))
  }
})

test('the page checks the fields with the service\'s own rules and names the message key of each error', () => {
  assert.deepEqual(checkFeedback({ locale: 'en', kind: 'idea', message: 'Add a dark board theme.', email: '' }), {})
  assert.deepEqual(checkFeedback({ locale: 'en', kind: '', message: 'short', email: 'nope' }), {
    kind: 'feedback.errors.kindRequired',
    message: 'feedback.errors.messageTooShort',
    email: 'feedback.errors.emailInvalid',
  })
  assert.deepEqual(checkFeedback({ locale: 'en', kind: 'bug', message: '', email: '' }), { message: 'feedback.errors.messageRequired' })
  assert.deepEqual(checkFeedback({ locale: 'en', kind: 'bug', message: 'a'.repeat(2001), email: '' }), { message: 'feedback.errors.messageTooLong' })
})

test('each answer of the service maps to what the page shows', () => {
  assert.deepEqual(feedbackOutcome(200, { ok: true }), { kind: 'sent' })
  assert.deepEqual(feedbackOutcome(400, { errors: { message: 'tooShort' } }), { kind: 'invalid', errors: { message: 'feedback.errors.messageTooShort' } })
  assert.deepEqual(feedbackOutcome(429, { error: 'rateLimited' }), { kind: 'rateLimited' })
  for (const [status, body] of [[503, { error: 'unavailable' }], [502, null], [500, null], [404, null], [400, null]]) {
    assert.deepEqual(feedbackOutcome(status, body), { kind: 'unavailable' }, String(status))
  }
})

