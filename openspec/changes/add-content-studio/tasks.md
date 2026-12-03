# Tasks

## 1. Spike

- [ ] 1.1 In a branch, add `nuxt-studio` with the admin variant (D1) and run it locally with a test OAuth app; verify an article edit previews and commits to a test branch, with `@nuxt/content` and `@nuxtjs/i18n` as installed; record the module version and callback path in `deploy/README.md`. If it fails, stop and report

## 2. Admin build

- [ ] 2.1 Finish the admin variant in `nuxt.config.ts` (D1, D5); verify `nuxt generate` output is byte-identical with and without the change (no Studio code in the public build) and `CAISSIO_ADMIN=1 nuxt build` produces a Node server

## 3. Pi

- [ ] 3.1 Add to `deploy/`: Node.js install, `caissio-admin.service`, Apache virtual host `admin.caissio.app` (proxy, headers, `X-Robots-Tag`), the auth routes' rate limit in the admin server, environment file template; verify `apache2ctl configtest`, `systemd-analyze verify` and a second run of the setup changes nothing
- [ ] 3.2 DNS record and certificate for `admin.caissio.app`, OAuth app created, secrets in `/etc/caissio-admin.env`; verify the sign-in screen answers over HTTPS with `X-Robots-Tag: noindex, nofollow`

## 4. Deployment

- [ ] 4.1 Extend the deploy workflow and the deploy gate with the admin build, upload and `activate-admin` (D4); verify a push to `main` updates both sites and `activate-admin <previous sha>` rolls the editor back

## 5. Verification

- [ ] 5.1 Sign in with a GitHub account without write access; verify it is refused
- [ ] 5.2 As the maintainer, fix a typo in an English article and publish; verify the commit on `main` and the fix live within 10 minutes
- [ ] 5.3 Publish an article whose front matter lacks a title; verify publication fails at the content check and the live site is unchanged
- [ ] 5.4 Verify the public home page makes no request to `admin.caissio.app` and its JS stays ≤ 140 KB gzipped

## 6. Checks

- [ ] 6.1 Lint, typecheck and `nuxt generate` green; Lighthouse mobile ≥ 95 on every category for the home page in each language; the editor checked in a browser at 1440 px (desktop editing only) and one edited article at 375 px and 1440 px
