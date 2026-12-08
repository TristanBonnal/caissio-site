# Tasks

## 1. Verification file

- [x] 1.1 Copy `BingSiteAuth.xml` as downloaded from Bing Webmaster Tools to `public/BingSiteAuth.xml`, byte for byte; verify `cmp` against the download and that `npm run generate` puts it at the root of `.output/public/` and that no sitemap lists it

## 2. Integration

- [x] 2.1 Lint, typecheck and `npm run build:release` green (no page changed, so no browser check is needed at 375 px and 1440 px beyond the home page loading without console error)
- [ ] 2.2 After merge and publication, verify from the server that `https://caissio.app/BingSiteAuth.xml` answers 200 with the user code, then ask the maintainer to click Verify in Bing Webmaster Tools

## Workflow follow-up

- Archive the change once Bing reports the site verified.
