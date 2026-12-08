# Tasks

## 1. Service

- [x] 1.1 Tests first: a message without load time and a spam message get the normal answer and are neither stored nor sent; `spam.test.mjs` covers the two messages received, lookalike domains, SEO pitches in English and French, and real feedback that must pass
- [x] 1.2 Drop messages without load time; `spam.mjs` content filter; `timing.mjs` shared with the page

## 2. Page

- [x] 2.1 Send button disabled until the script runs, `<noscript>` note with the contact address in the five languages; fetch the token again at send time, wait out the 3-second minimum, or show "unavailable"
- [x] 2.2 `deploy/tests/server-test.sh` sends a signed load time

## 3. Integration

- [x] 3.1 Service tests, lint, typecheck and build green; the page checked in the browser with and without JavaScript
