# Design

## Decisions

### D1. A signed load time is required
`add-feedback-form` D5 let a post without token through so that visitors without JavaScript could write; bots use exactly that path. The maintainer chose to require the token: a message without one is dropped with the normal answer and a line in the journal (`no load time`). The prerendered page renders the send button `disabled` until the script runs, and a `<noscript>` note gives `contact@caissio.app`. If the token fetch on load failed, the script fetches it at send time and then waits the 3-second minimum (`timing.mjs`, shared by the service and the page without `node:crypto`) so that its own message is not taken for a bot's.
- Rejected: keep the no-JS path and filter only links in tokenless posts — a bot without a link still reaches the mailbox, and no-JS visitors are rare on this site.

### D2. Content filter
`spam.mjs` reads host names in the message and the reply address. A host containing `caissio` that is not `caissio.app` or a subdomain is a lookalike; an indexing or SEO pitch (`search index`, `search engine(s)`, `search results`, `indexing`, `référencement`, `SEO`, `backlinks`) together with a host other than caissio.app is a pitch. Both get the normal answer, like the hidden field. Words without a link, and links without a pitch, pass: real feedback mentions lichess.org or "Google search results".
- Rejected: a captcha (still out of scope, add-feedback-form D2); a fixed list of spam domains — they change with each message.
