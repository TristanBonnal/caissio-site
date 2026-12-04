import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isExternalLink } from '../app/utils/links.ts'

test('treats links to other sites as external', () => {
  for (const href of ['https://doi.org/10.1037/0033-2909.132.3.354', 'http://example.com', '//fr.wikipedia.org/wiki/Partie_espagnole', 'HTTPS://GITHUB.COM/x']) {
    assert.equal(isExternalLink(href), true, href)
  }
})

test('keeps links within the site, anchors and mail links in place', () => {
  for (const href of ['/blog/fsrs-vs-sm-2/', '/en/blog/', '#sources', '', 'mailto:contact@example.com', 'https://caissio.app/privacy/', '//caissio.app/en/']) {
    assert.equal(isExternalLink(href), false, href)
  }
})

test('does not mistake a host that only starts like the site for the site', () => {
  assert.equal(isExternalLink('https://caissio.app.example.com/'), true)
  assert.equal(isExternalLink('https://stats.caissio.app/'), true)
})
