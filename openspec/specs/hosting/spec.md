# hosting Specification

## Purpose

Produce the site as plain static files that any static web server can serve (a Raspberry Pi with nginx as well as a static hosting service), so the hosting choice stays open.

## Requirements

### Requirement: Static output
The build SHALL produce only static files (HTML, CSS, JS, images, fonts, XML, text) in one output directory and SHALL need no server code at runtime.

#### Scenario: Output contents
- **WHEN** the site is built
- **THEN** the output directory holds static files only

### Requirement: Host-agnostic URLs
Every page SHALL be written as `<path>/index.html` so that its URL with a trailing slash works on any static server without rewrite rules, and the site SHALL rely on no host-specific redirect or header file to behave as specified.

#### Scenario: Plain static server
- **GIVEN** the output directory served by a plain static file server
- **WHEN** a visitor opens `/en/blog/`
- **THEN** the English blog listing shows

### Requirement: Local test
The project SHALL offer one command that builds the site and serves the output locally, and one command that runs a development server with hot reload.

#### Scenario: Test the production build
- **WHEN** the developer runs the documented preview command
- **THEN** the built site is served on a local port and every page works as in production

### Requirement: Canonical origin over HTTPS
The site SHALL be served at `https://caissio.app/` with a valid certificate that never comes within 7 days of expiry, over TLS 1.2 or later only; `http://caissio.app/…`, `http://www.caissio.app/…` and `https://www.caissio.app/…` SHALL answer a 301 redirect to the same path on `https://caissio.app`.

#### Scenario: Plain HTTP link
- **WHEN** a visitor opens `http://caissio.app/en/blog/`
- **THEN** they receive a 301 to `https://caissio.app/en/blog/` and the English blog listing shows

#### Scenario: www host
- **WHEN** a visitor opens `https://www.caissio.app/legal/`
- **THEN** they receive a 301 to `https://caissio.app/legal/`

### Requirement: Security headers
Every response SHALL carry `Strict-Transport-Security` (max-age at least 2 years, subdomains included), a `Content-Security-Policy` that allows scripts, styles, images, fonts and connections from the site's own origin only (inline scripts by hash only, no `eval`, no framing, no plugins), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` and a `Permissions-Policy` denying camera, microphone and geolocation.

#### Scenario: Header scan
- **WHEN** `https://caissio.app/` is scanned by Mozilla's HTTP Observatory
- **THEN** it scores A or better

#### Scenario: Policy does not break the page
- **WHEN** a visitor opens any page in Chrome or Firefox
- **THEN** the console shows no content security policy violation and the page works as specified

### Requirement: Caching
Fingerprinted build assets SHALL be cacheable for one year as immutable, other images and fonts for 7 days, and HTML pages, the sitemap and robots.txt SHALL be revalidated on every visit so that a publication shows at once.

#### Scenario: Repeat visit after a publication
- **GIVEN** a visitor who loaded the home page before a new version was published
- **WHEN** they reload it
- **THEN** they get the new HTML, and unchanged fingerprinted scripts come from their browser cache

### Requirement: Compression
HTML, CSS, JavaScript, SVG, JSON, XML and text responses SHALL be sent compressed to browsers that accept it.

#### Scenario: Home page transfer
- **WHEN** a browser accepting gzip loads `https://caissio.app/`
- **THEN** the HTML and every script arrive compressed

### Requirement: Server logs
The server SHALL keep visit records with the visitor's IP address anonymised (IPv4 last byte, IPv6 last 80 bits zeroed), without cookies or identifiers, and SHALL delete them after 7 days.

#### Scenario: Log retention
- **WHEN** the server's access logs are inspected
- **THEN** no full IP address appears and no record is older than 7 days

### Requirement: Image media types
Every image SHALL be sent with a `Content-Type` matching its content, whatever its file name: `image/avif` for AVIF, `image/webp` for WebP, `image/png` for PNG, `image/svg+xml` for SVG.

#### Scenario: Resized screenshot in AVIF
- **WHEN** `https://caissio.app/_ipx/f_avif&q_80&s_280x607/screens/fr/home.png` is requested
- **THEN** it answers 200 with `Content-Type: image/avif`

#### Scenario: Resized screenshot in WebP
- **WHEN** `https://caissio.app/_ipx/f_webp&q_80&s_280x607/screens/fr/home.png` is requested
- **THEN** it answers 200 with `Content-Type: image/webp`

#### Scenario: Original PNG
- **WHEN** `https://caissio.app/logo-512.png` is requested
- **THEN** it answers 200 with `Content-Type: image/png`

### Requirement: Directory URLs only
A request whose path ends in `/index.html` SHALL answer a 301 redirect to the same path without `index.html`, query string kept, so that each page has one URL. The directory URL itself SHALL keep answering 200 with the page.

#### Scenario: Home page file
- **WHEN** a visitor opens `https://caissio.app/index.html`
- **THEN** they receive a 301 to `https://caissio.app/`, and `https://caissio.app/` answers 200

#### Scenario: Page in a language
- **WHEN** a visitor opens `https://caissio.app/en/blog/index.html?x=1`
- **THEN** they receive a 301 to `https://caissio.app/en/blog/?x=1`

#### Scenario: Other HTML files untouched
- **WHEN** a visitor opens `https://caissio.app/404.html` or `https://caissio.app/feedback/unavailable.html`
- **THEN** no redirect is sent
