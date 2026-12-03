# Tasks

## 0. Already done

- [x] 0.1 Restore `privacy.html` at the repo root so the GitHub Pages URL declared in the Play Console answers again (commit b73f400, 2026-12-03); verified: `https://tristanbonnal.github.io/caissio-site/privacy.html` answers 200

## 1. Prerequisites (maintainer, outside the repo)

- [ ] 1.1 Check the box: public IPv4 (not CGNAT), fixed or dynamic, IPv6 routed to the LAN or not, ports 80/443 forwardable; record the answers in `deploy/README.md`. If CGNAT or blocked ports, pause the change and revisit the exposure decision
- [ ] 1.2 Buy `caissio.app` at OVH; verify it appears in the OVH manager with DNS zone hosted at OVH
- [ ] 1.3 Check the Pi model, OS (Raspberry Pi OS Lite 64-bit, Bookworm) and boot medium; record them in `deploy/README.md`
- [ ] 1.4 Get the host details (name, postal address, phone) to publish in the legal notice

## 2. Site code: legal notice and privacy policy

- [ ] 2.1 Change `app/app.config.ts` `host` to `{ name, address, phone }` with empty strings; `app/pages/legal.vue` shows the host section only when all three are set, phone as a `tel:` link; verify with `npm run generate` that the section is absent with empty values and present in the four languages with test values
- [ ] 2.2 Add the server-logs sentence (anonymised IP, no cookies or identifiers, deleted after 7 days) to the website section of `content/pages/{fr,en,es,pt-br}/privacy.md`; verify `npm run check:content` passes and the sentence renders on the four privacy pages

## 3. Build scripts

- [ ] 3.1 Write `scripts/check-host.mjs` (exits non-zero naming each empty host field) and an npm script `check:host`; verify it fails with an empty phone and passes with all three set
- [ ] 3.2 Write `scripts/build-csp.mjs`: hash every inline executable script of `.output/public/**/*.html` (skip JSON and JSON-LD) and write `.output/nginx-csp.conf` with the policy of design D5; verify the hashes of a generated page match its inline scripts and the file is one `add_header … always;` line
- [ ] 3.3 Write `scripts/precompress.mjs`: gzip (level 9) every HTML, CSS, JS, SVG, JSON, XML and TXT file of `.output/public` next to the original; verify `.gz` files exist and decompress to the originals
- [ ] 3.4 Add an npm script `build:release` chaining `generate`, `build-csp`, `precompress`; verify it runs from a clean checkout

## 4. Server configuration in the repo (`deploy/`)

- [ ] 4.1 Write `deploy/nginx/caissio.app.conf`: HTTP and `www` 301 to `https://caissio.app$request_uri`, TLS 1.2/1.3 intermediate, root `/srv/caissio/current/public`, `try_files`, `error_page 404 /404.html`, `location = /privacy.html` 301 to `/privacy/`, include of `/srv/caissio/current/nginx-csp.conf`; verify with `nginx -t` in a Debian Bookworm container
- [ ] 4.2 Write `deploy/nginx/snippets/caissio-headers.conf` (HSTS 63072000 with subdomains, nosniff, referrer policy, permissions policy) and `caissio-cache.conf` (cache rules of D4), `gzip_static on` plus `gzip on` for the rest; verify in the container with `curl -I` against a copy of `.output` that each path class gets the expected `Cache-Control` and `Content-Encoding`
- [ ] 4.3 Write `deploy/nginx/conf.d/caissio-log.conf`: the `map` for `$remote_addr_anon` (IPv4 /24, IPv6 /48) and a `caissio_anon` log format; error log at `crit`; write `deploy/logrotate/caissio` (daily, `rotate 7`); verify in the container that an IPv4 and an IPv6 request (`curl --interface`/`X-Real-IP` test setup) are logged anonymised
- [ ] 4.4 Write `deploy/bin/caissio-deploy-gate` (forced command: `rrsync` into `releases/`, `activate <sha>`, `list`) and `deploy/bin/caissio-activate` (checks `public/index.html` and `nginx-csp.conf`, `nginx -t`, atomic `ln -sfn` + `mv -T` of `current`, reload, keep 5 newest); verify with a shell test in the container: activate, roll back, rejection of any other command, pruning to 5
- [ ] 4.5 Write `deploy/setup.sh` (idempotent: packages nginx, certbot, python3-certbot-nginx, rsync, fail2ban, ufw, unattended-upgrades, ddclient if needed; deploy user and directories; config copies; sshd hardening on the high port; ufw 80/443/high port) and `deploy/README.md` (box forwarding, DNS records, first certificate, secrets, rollback command); verify `shellcheck` passes and a second run changes nothing

## 5. Publication workflow

- [ ] 5.1 Write `.github/workflows/deploy.yml` (push to `main` and manual dispatch): `npm ci`, `check:content`, `lint`, `typecheck`, `check:host`, `build:release`, `rsync` to `releases/<sha>/`, `ssh … activate <sha>`, with `DEPLOY_HOST`, `DEPLOY_PORT`, `DEPLOY_KEY`, `DEPLOY_KNOWN_HOSTS`; `concurrency` group so two pushes never publish at once; verify with `actionlint`
- [ ] 5.2 Generate the deploy key pair, put the public key with `restrict,command=` in the Pi's `deploy` `authorized_keys` and the private key and host key in the repository secrets; verify an `ssh` without the forced command's syntax is refused

## 6. Server setup and go-live

- [ ] 6.1 Box: DHCP reservation for the Pi, forward TCP 80, 443 and the SSH port; run `deploy/setup.sh` on the Pi; verify `nginx -t` and `ufw status`
- [ ] 6.2 OVH DNS: `A` (and `AAAA` per 1.1) for `caissio.app`, `CNAME www`; DynHost + ddclient if the IPv4 is dynamic; verify `dig caissio.app` and `dig www.caissio.app` from outside
- [ ] 6.3 certbot for `caissio.app` and `www.caissio.app` with the reload hook; verify `certbot renew --dry-run`
- [ ] 6.4 Fill the host details in `app.config.ts` from 1.4, push to `main`; verify the workflow publishes and `https://caissio.app/` answers within 10 minutes

## 7. Verification of the spec scenarios on production

- [ ] 7.1 Redirects: `http://caissio.app/en/blog/`, `https://www.caissio.app/legal/`, `https://caissio.app/privacy.html` each answer one 301 to the expected URL; an unknown path answers 404 with the localized page
- [ ] 7.2 Headers and TLS: Mozilla HTTP Observatory A or better; SSL Labs shows TLS 1.2+ only; Playwright run on every page in Chromium and Firefox reports no CSP violation in the console
- [ ] 7.3 Caching and compression: repeat visit after a new publication gets the new HTML and unchanged `/_nuxt/` files from cache; HTML and scripts arrive with `Content-Encoding: gzip`; Lighthouse mobile home still 95 or better
- [ ] 7.4 Deployment: a push with a removed Spanish key fails and the live version is unchanged; a push with an empty host phone fails naming the field; publishing while `curl` loops on the home page and one asset never yields a 404 or mixed version; `activate <previous sha>` restores the previous version in under a minute
- [ ] 7.5 Logs: after a day, `/var/log/nginx/` access lines show only anonymised addresses; after 8 days, no file older than 7 days

## 8. Former URLs and external references

- [ ] 8.1 Turn the repo-root `privacy.html` into the forwarding page of D9 (meta refresh, canonical, visible FR/EN link, `noindex`); verify the GitHub Pages URL lands on `https://caissio.app/privacy/`
- [ ] 8.2 Play Console: privacy policy URL `https://caissio.app/privacy/`, website `https://caissio.app/`; verify both in the store listing
- [ ] 8.3 App repo: update `docs/PLAY_CONSOLE.md` and `docs/LAUNCH.md` with the new URLs and the hosting choice (commit in that repo); verify no `github.io` reference remains in them

## 9. Project context and final checks

- [ ] 9.1 Update `openspec/config.yaml` context: host chosen (Raspberry Pi, nginx, `https://caissio.app`), publication from `main`; verify `openspec validate --all` passes
- [ ] 9.2 Lint, typecheck and `nuxt generate` green; Lighthouse mobile ≥ 95 on every category for the home page in each language on `https://caissio.app`; every changed page (legal notice, privacy policy) checked in a browser at 375 px and 1440 px

## Workflow follow-up

- Archive this change once every task above is checked.
- App repo change: point `lib/features/settings/about_screen.dart` to `https://caissio.app/privacy/`.
- Next site changes on the same Pi: Matomo, Nuxt Studio, feedback form.
