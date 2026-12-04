# Proposal

## Why

Players who want to report a bug, suggest a feature or ask a question have only the contact e-mail in the legal notice. A short form, in their language, lowers that barrier, brings structured messages (bug, idea, question) and tells the maintainer which page and language they came from, without any third-party form or captcha service.

## What Changes

- Visitors open "Donner votre avis" (Feedback, Opinión, Sua opinião) from the footer, pick what it is about (bug, idea, question, other), write their message, optionally leave an e-mail for a reply, and send. They see a thank-you message in their language, with or without JavaScript.
- The maintainer receives each message by e-mail (from an address on `caissio.app`, reply-to the visitor's e-mail when given), and messages are kept on the server for 12 months.
- Spam is filtered without a captcha: a hidden field, a minimum time to fill the form, and a limit on messages per address and hour.
- The privacy policy states what the form collects, why, and for how long.

Out of scope: a form inside the app, attachments or screenshots, an admin interface to answer from (replies go by e-mail), automatic acknowledgement e-mails to visitors, a public roadmap or voting.

## Capabilities

### New Capabilities
- `feedback`: the feedback page and form, its delivery to the maintainer, spam filtering and data retention.

### Modified Capabilities
- `landing-page`: the footer links to the feedback page.
- `legal-pages`: the privacy policy discloses the feedback form's data.

## Impact

- Site: feedback page and thank-you page, footer link, strings and privacy copy in four languages.
- New service `services/feedback/` (Node.js, SQLite, SMTP), its tests, a systemd unit and the Apache route `/api/feedback` on `caissio.app` (mod_proxy_http).
- Deploy workflow and gate: build, upload and activate the service.
- External: the existing OVH mailbox `contact@caissio.app` sends the messages (SMTP login); DKIM and DMARC records recommended.
- Depends on `host-on-raspberry-pi`; its footer delta assumes `add-whats-new-page` is applied first.
