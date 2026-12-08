import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateFeedback } from '../src/validate.mjs'

const valid = { locale: 'en', kind: 'idea', message: 'Add a dark board theme, please.', email: '', page: '/en/blog/' }

test('accepts a complete message and trims it', () => {
  const result = validateFeedback({ ...valid, message: '  Add a dark board theme, please.  ', email: ' me@example.org ' })
  assert.deepEqual(result, {
    ok: true,
    value: { locale: 'en', kind: 'idea', message: 'Add a dark board theme, please.', email: 'me@example.org', page: '/en/blog/' },
  })
})

test('the e-mail address is optional', () => {
  const result = validateFeedback({ ...valid, email: undefined })
  assert.equal(result.ok, true)
  assert.equal(result.value.email, null)
})

test('each subject is accepted, anything else is refused', () => {
  for (const kind of ['bug', 'idea', 'question', 'other']) {
    assert.equal(validateFeedback({ ...valid, kind }).ok, true, kind)
  }
  assert.deepEqual(validateFeedback({ ...valid, kind: '' }).errors, { kind: 'required' })
  assert.deepEqual(validateFeedback({ ...valid, kind: 'praise' }).errors, { kind: 'required' })
})

test('a message needs 10 to 2,000 characters, counted as characters, not bytes', () => {
  assert.deepEqual(validateFeedback({ ...valid, message: '' }).errors, { message: 'required' })
  assert.deepEqual(validateFeedback({ ...valid, message: 'Too short' }).errors, { message: 'tooShort' })
  assert.deepEqual(validateFeedback({ ...valid, message: '   12345   ' }).errors, { message: 'tooShort' })
  assert.equal(validateFeedback({ ...valid, message: 'é'.repeat(10) }).ok, true)
  assert.equal(validateFeedback({ ...valid, message: '♞'.repeat(2000) }).ok, true)
  assert.deepEqual(validateFeedback({ ...valid, message: 'a'.repeat(2001) }).errors, { message: 'tooLong' })
})

test('line breaks in a message are kept, as LF', () => {
  assert.equal(validateFeedback({ ...valid, message: 'First line\r\nsecond line' }).value.message, 'First line\nsecond line')
})

test('an e-mail address must be one plain address', () => {
  for (const email of ['not-an-address', 'a@b', 'a@b.c\r\nBcc: x@y.z', 'a@b.c, d@e.f', 'Name <a@b.c>', 'a b@c.d', `${'a'.repeat(250)}@b.cd`]) {
    assert.deepEqual(validateFeedback({ ...valid, email }).errors, { email: 'invalid' }, email)
  }
  assert.equal(validateFeedback({ ...valid, email: 'joueur.club+caissio@exemple.fr' }).ok, true)
})

test('the language must be one of the site\'s five', () => {
  for (const locale of ['fr', 'en', 'es', 'pt-br', 'de']) {
    assert.equal(validateFeedback({ ...valid, locale }).ok, true, locale)
  }
  assert.deepEqual(validateFeedback({ ...valid, locale: 'it' }).errors, { locale: 'invalid' })
})

test('the source page is kept only when it is a path of the site', () => {
  assert.equal(validateFeedback({ ...valid, page: '/pt-br/blog/abertura-italiana/' }).value.page, '/pt-br/blog/abertura-italiana/')
  for (const page of ['', 'https://evil.example/', '//evil.example/', '/a b', '/x\ny', `/${'a'.repeat(300)}`, undefined]) {
    const result = validateFeedback({ ...valid, page })
    assert.equal(result.ok, true, String(page))
    assert.equal(result.value.page, null, String(page))
  }
})

test('several errors are reported together', () => {
  assert.deepEqual(validateFeedback({ locale: 'fr', kind: '', message: 'court', email: 'nope' }).errors, {
    kind: 'required',
    message: 'tooShort',
    email: 'invalid',
  })
})

test('values that are not strings are refused, not crashed on', () => {
  const result = validateFeedback({ locale: 'fr', kind: ['bug'], message: { a: 1 }, email: 42 })
  assert.equal(result.ok, false)
  assert.deepEqual(Object.keys(result.errors).sort(), ['email', 'kind', 'message'])
})
