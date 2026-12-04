# Design

## Context

The site is static on the Pi behind Apache 2.4 (`host-on-raspberry-pi`), with CSP `form-action 'self'` and `connect-src 'self'`. Sending mail directly from a home connection is blocked or lands in spam, so the user chose the OVH mailbox's SMTP. Node.js is installed on the Pi by whichever of this change and `add-content-studio` comes first. The publisher's contact address is in `app.config.ts`.

## Goals / Non-Goals

**Goals:**
- Progressive enhancement: the form is plain HTML that posts; JavaScript only improves it.
- A service small enough to read in one sitting, with tests.

**Non-Goals:**
- An inbox UI; the mailbox is the inbox.

## Decisions

### D1. Same-origin endpoint, small Node service
`POST /api/feedback` on `caissio.app` is proxied by Apache (`ProxyPass`, mod_proxy_http) to `services/feedback` (Node 24, `node:http` + a validation module, Node's built-in `node:sqlite`, `nodemailer`; no native module to build on the Pi), listening on 127.0.0.1:3200 under systemd (`caissio-feedback.service`, own user, `EnvironmentFile` with SMTP credentials, memory limit 128 MB). It accepts `application/x-www-form-urlencoded` (no-JS post → `303` to `/<lang>/feedback/thanks/`; an invalid, rate-limited or unstorable post gets a small HTML page in the visitor's language with a link back to the form) and `application/json` (JS → `200`/`400`/`429`/`503` JSON). The service's code ships in each release (`releases/<sha>/feedback/`, its only dependency `nodemailer` installed by the build) and runs from `/srv/caissio/current/feedback`: `caissio-activate` restarts it, waits for it to answer, and switches back to the previous release if it does not. Apache limits the body to 16 KB (`LimitRequestBody`). Apache has no per-route request limit, so the service's per-IP hourly limit is the only one (mod_evasive stays the server-wide backstop); the service reads the address from the last `X-Forwarded-For` entry, which Apache's proxy sets.
- Rejected: a PHP script on the Matomo PHP-FPM — couples feedback to an optional change, and the site's code is TypeScript. A third-party form service (Formspree, Tally) — a third party receives visitors' messages. Nitro server routes in the site — the public site must stay static.

### D2. Spam filtering
A hidden `website` field (off-screen, `tabindex=-1`, `autocomplete=off`); a `loadedAt` timestamp signed with an HMAC (secret in the environment file) to refuse forged times and submissions under 3 s; an in-memory per-IP sliding window of 5 per hour. Honeypot and timing failures get the normal success answer and are dropped; the rate limit answers 429 with a localized message.
- Rejected: a self-hosted captcha (proof of work, ALTCHA) — JavaScript cost and friction for a low-traffic form; reconsidered if spam gets through.

### D3. Storage and retention
SQLite file `/var/lib/caissio-feedback/feedback.db` (table: id, received_at, locale, page, kind, message, email, mailed_at). An hourly systemd timer (`caissio-feedback-maintain`) deletes rows older than 12 months, runs `VACUUM` after a deletion, and mails rows a failed send left behind (older than 5 minutes, so as not to race the service's own send). If SMTP fails, `mailed_at` stays null until the timer succeeds; the visitor still gets a success answer once the message is stored.
- Rejected: e-mail only — a message is lost if SMTP is down. Files per message — harder to expire and to retry.

### D4. Mail
SMTP submission to OVH (`ssl0.ovh.net:465`) logged in as the publisher's existing mailbox `contact@caissio.app`, sent from and to that address (the maintainer chose not to open a separate `feedback@` mailbox), `Reply-To` the visitor's e-mail when given (validated, single address, no header injection), subject `[Caïssio feedback] <kind> (<locale>)`, plain-text body. DNS: OVH MX and SPF `include:mx.ovh.com` (in place); DKIM from OVH and DMARC `p=quarantine` recommended.
- Rejected: sending from the Pi with its own MTA — home IPs are on block lists.

### D5. Site pages
`/feedback/` and `/feedback/thanks/` in each language, prerendered; the form posts to `/api/feedback` with hidden `locale`, `page` (the referring path, from the query string set by the footer link) and signed `loadedAt` (fetched by JS from `GET /api/feedback/token`; a prerendered page cannot carry a per-visit time, so a post without token, the no-JavaScript case, skips the timing check and relies on the hidden field and the hourly limit). With JavaScript, a small page-scoped script validates fields, sends JSON and shows the result in place, focusing the confirmation. The page checks fields with the service's own `validate.mjs`, so both always agree. Both pages are `noindex` and stay out of the sitemap: they bring no search traffic.
- Rejected: a client-only form — no-JS visitors could not send.

## Risks / Trade-offs

- [OVH mailbox not included with the domain offer] → task 1.1 checks; if not, the cheapest OVH mailbox is the fallback, and the change records the cost.
- [Spam waves] → logs of dropped submissions are counted (not stored) and visible in the service's journal; a captcha can be added later.
- [Personal data in e-mails] → the mailbox is the publisher's; the privacy policy says messages are e-mailed to the publisher.
