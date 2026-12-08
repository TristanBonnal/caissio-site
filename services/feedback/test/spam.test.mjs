import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spamReason } from '../src/spam.mjs'

// Two messages the form actually received in December 2026.
const received = [
  { email: 'domains@search-caissio.app', message: 'Hi\n\nAdd caissio.app in Google\'s Search Index so it can be visible in online search results!\n\nRegister caissio.app here: indexhelper.live' },
  { email: 'domains@search-caissio.app', message: 'Hey\n\nFeature caissio.app in Google\'s Search Index and have it be visible in web search results!\n\nInclude caissio.app today: siteindex.live' },
]

test('the search-index pitches the form received are spam', () => {
  for (const fields of received) assert.notEqual(spamReason(fields), null)
})

test('a reply address on a domain imitating caissio is spam', () => {
  for (const email of ['domains@search-caissio.app', 'x@caissio-seo.com', 'x@mail.caissio.net', 'x@CAISSIO.co']) {
    assert.equal(spamReason({ email, message: 'A perfectly ordinary message.' }), 'lookalike domain', email)
  }
})

test('a domain imitating caissio in the message is spam', () => {
  assert.equal(spamReason({ email: null, message: 'Your listing is ready at caissio-index.live, confirm it.' }), 'lookalike domain')
})

test('caissio.app itself is not a lookalike', () => {
  assert.equal(spamReason({ email: 'contact@caissio.app', message: 'The page https://caissio.app/en/blog/ has a typo.' }), null)
  assert.equal(spamReason({ email: null, message: 'www.caissio.app loads slowly on my phone.' }), null)
})

test('a search-index pitch with a link is spam, in English or French', () => {
  assert.equal(spamReason({ email: null, message: 'Get your site in the Google index today: fastindex.io' }), 'search-index pitch')
  assert.equal(spamReason({ email: null, message: 'Boostez votre référencement avec https://seo-pro.example' }), 'search-index pitch')
  assert.equal(spamReason({ email: null, message: 'We submit caissio.app to every search engine: submitter.xyz' }), 'search-index pitch')
})

test('real feedback passes, even with a link or a word about search', () => {
  for (const fields of [
    { email: 'me@example.org', message: 'Add a dark board theme, please.' },
    { email: null, message: 'The opening from lichess.org/opening/Sicilian is missing in the app.' },
    { email: null, message: 'I found Caïssio through Google search results, great app!' },
    { email: null, message: 'Le référencement de mes répertoires dans l\'appli est confus.' },
    { email: null, message: 'Version 1.2 crashes when I import a PGN file.' },
  ]) {
    assert.equal(spamReason(fields), null, fields.message)
  }
})
