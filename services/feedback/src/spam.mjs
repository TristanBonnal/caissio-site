// Content filter of the feedback form (change harden-feedback-spam): recognizes the spam that
// bots post despite the hidden field and the signed load time. Real feedback rarely carries a
// link, and never a domain dressed up as caissio's or a pitch to get the site into Google.

// A host name: labels separated by dots, ending in a top-level domain of letters.
const domainPattern = /(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}(?![\w-])/gi
const ownDomain = /(?:^|\.)caissio\.app$/
const searchPitch = /search index|google'?s? index|search engines?|search results|indexing|référencement|\bseo\b|backlinks?/i

function domains(text) {
  return (text.match(domainPattern) ?? []).map(domain => domain.toLowerCase())
}

// The reason a message is spam ('lookalike domain' or 'search-index pitch'), or null.
export function spamReason({ message, email }) {
  const found = domains(message ?? '')
  const all = email ? [...found, ...domains(email.split('@').at(-1))] : found
  if (all.some(domain => domain.includes('caissio') && !ownDomain.test(domain))) return 'lookalike domain'
  if (searchPitch.test(message ?? '') && found.some(domain => !ownDomain.test(domain))) return 'search-index pitch'
  return null
}
