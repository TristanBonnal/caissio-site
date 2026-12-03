# Tasks

## 1. Mail

- [ ] 1.1 Check the OVH offer for a mailbox on `caissio.app`; create `feedback@caissio.app` and the MX, SPF, DKIM and DMARC records; verify a test mail sent through `ssl0.ovh.net:465` reaches the contact address and passes SPF, DKIM and DMARC in its headers

## 2. Service

- [ ] 2.1 Create `services/feedback/` with validation, HMAC token, honeypot, timing and rate limit (D2), with `node:test` tests for each rule; verify `npm test` in the service passes
- [ ] 2.2 Add SQLite storage, SMTP sending with retry and the retention job (D3, D4), with tests using a fake SMTP server; verify a stored message is mailed, a failed send is retried, and a 13-month-old row is deleted
- [ ] 2.3 Add `caissio-feedback.service`, the retention timer, the Apache route with `LimitRequestBody`, and the environment file template to `deploy/`; verify `systemd-analyze verify`, `apache2ctl configtest` and an idempotent second run of the setup

## 3. Site

- [ ] 3.1 Add `/feedback/` and `/feedback/thanks/` (D5) with strings in the four languages, labels, error messages and the privacy notice; verify with axe that the form has no violation and errors are announced
- [ ] 3.2 Add the page-scoped script for in-place sending; verify with Playwright: valid message (thank-you in place), 5-character message (error next to field), service down (message with contact address), and without JavaScript (lands on the thank-you page)
- [ ] 3.3 Add the footer link with the source page, and the feedback paragraph to `content/pages/{fr,en,es,pt-br}/privacy.md`; verify the Portuguese footer links to `/pt-br/feedback/` and the four privacy pages describe the form's data

## 4. Deployment and verification

- [ ] 4.1 Extend the deploy workflow and gate to upload and activate the service; verify a push to `main` restarts it with the new version
- [ ] 4.2 On production: send one message per subject in two languages; verify each e-mail arrives within a minute with the right reply-to; send six in an hour from one address and verify the sixth is refused; submit with the hidden field filled and verify no e-mail

## 5. Checks

- [ ] 5.1 Lint, typecheck and `nuxt generate` green; Lighthouse mobile ≥ 95 on every category for the home page in each language; feedback and thank-you pages checked in a browser at 375 px and 1440 px in the four languages
