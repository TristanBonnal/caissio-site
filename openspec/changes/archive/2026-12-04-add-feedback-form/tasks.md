# Tasks

## 1. Mail

- [x] 1.1 Use the existing OVH mailbox `contact@caissio.app` as the sender (no separate `feedback@` mailbox, maintainer's choice); verify a test mail sent through `ssl0.ovh.net:465` with its login reaches the contact address and passes SPF in its headers (2026-12-04: login and send through `ssl0.ovh.net:465` ok, the mail arrives with `spf=pass` and `dkim=pass`; DMARC has no record yet, optional)

## 2. Service

- [x] 2.1 Create `services/feedback/` with validation, HMAC token, honeypot, timing and rate limit (D2), with `node:test` tests for each rule; verify `npm test` in the service passes
- [x] 2.2 Add SQLite storage, SMTP sending with retry and the retention job (D3, D4), with tests using a fake SMTP server; verify a stored message is mailed, a failed send is retried, and a 13-month-old row is deleted
- [x] 2.3 Add `caissio-feedback.service`, the retention timer, the Apache route with `LimitRequestBody`, and the environment file template to `deploy/`; verify `systemd-analyze verify`, `apache2ctl configtest` and an idempotent second run of the setup

## 3. Site

- [x] 3.1 Add `/feedback/` and `/feedback/thanks/` (D5) with strings in the four languages, labels, error messages and the privacy notice; verify with axe that the form has no violation and errors are announced
- [x] 3.2 Add the page-scoped script for in-place sending; verify with Playwright: valid message (thank-you in place), 5-character message (error next to field), service down (message with contact address), and without JavaScript (lands on the thank-you page)
- [x] 3.3 Add the footer link with the source page, and the feedback paragraph to `content/pages/{fr,en,es,pt-br}/privacy.md`; verify the Portuguese footer links to `/pt-br/feedback/` and the four privacy pages describe the form's data

## 4. Deployment and verification

- [x] 4.1 Extend the deploy workflow and gate to upload and activate the service; verify a push to `main` restarts it with the new version (2026-12-04: merge of #17, deploy run 47433008214 green; `caissio-activate` started the service from release `e0b5542` at 21:55:52, 0 restarts, about 70 MB; `/api/feedback/token` answers through Apache with `Cache-Control: no-store`)
- [x] 4.2 On production: send one message per subject in two languages; verify each e-mail arrives within a minute with the right reply-to; send six in an hour from one address and verify the sixth is refused; submit with the hidden field filled and verify no e-mail (2026-12-04: bug and idea in French, question and other in English: each mailed in under 1 s with the visitor's address as Reply-To, none when empty, and the source page; the hidden field got the normal answer, no e-mail, one journal line; the sixth message got 429, and the form without JavaScript got the Spanish page; no IP address in the database; the test rows were deleted)

## 5. Checks

- [x] 5.1 Lint, typecheck and `nuxt generate` green; feedback and thank-you pages checked in a browser at 375 px and 1440 px in the four languages (2026-12-04: lint, typecheck, tests and `nuxt generate` green in CI; on production, `/feedback/` and `/feedback/thanks/` in the four languages at 375 px and 1440 px answer 200, no horizontal overflow, no console error, the form gets its signed token)
