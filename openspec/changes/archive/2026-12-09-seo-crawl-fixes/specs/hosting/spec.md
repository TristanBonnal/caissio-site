## ADDED Requirements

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
