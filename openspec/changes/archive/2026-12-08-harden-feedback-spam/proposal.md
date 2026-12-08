# Proposal

## Why

Since early December 2026 the maintainer has received, every day or two, "feedback" that is a search-index scam: reply address `domains@search-caissio.app`, page unknown, a pitch to "add caissio.app to Google's Search Index" and a link to a domain that changes each time (`indexhelper.live`, `siteindex.live`). The bot posts straight to `/api/feedback` without a load time, which the service accepted as the no-JavaScript case: only the hidden field and the hourly limit stood in its way, and it fills neither.

## What Changes

- The service drops, with the normal answer, any message without a signed load time. Sending the form now needs JavaScript; without it, the send button stays disabled and the page gives the contact e-mail address.
- The page fetches the token again when the visitor sends if the first fetch failed, and says the service is unavailable, with the address, if it still has none.
- A content filter drops, with the normal answer, messages whose reply address or text holds a domain imitating caissio (`*caissio*` other than `caissio.app`), and messages that pitch search indexing or SEO and carry a link.

## Capabilities

### Modified Capabilities

- `feedback`: sending needs JavaScript; spam filtering adds the missing-token rule and the content filter.

## Impact

- `services/feedback/src/app.mjs`, new `spam.mjs` and `timing.mjs`, tests.
- `app/pages/feedback/index.vue`, `app/utils/feedback.ts`, `noScript` text in the five locales.
- `deploy/tests/server-test.sh` sends a signed load time.
