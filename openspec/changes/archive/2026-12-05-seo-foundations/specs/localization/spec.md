# Spec Delta

## MODIFIED Requirements

### Requirement: Language URLs
The site SHALL serve French without prefix and the other languages under a prefix: `/` (fr), `/en/`, `/es/`, `/pt-br/`, with the `html` element's `lang` set to `fr`, `en`, `es` or `pt-BR`. A page SHALL keep the same path below the prefix in every language, except articles and pages with a translated path, whose path below the prefix is written in each language (for example the About page: `/a-propos/`, `/en/about/`, `/es/acerca-de/`, `/pt-br/sobre/`) and linked to its translations.

#### Scenario: Privacy policy in Portuguese
- **WHEN** a visitor opens `/pt-br/privacy/`
- **THEN** the privacy policy shows in Brazilian Portuguese with `lang="pt-BR"`

#### Scenario: About page in Spanish
- **WHEN** a visitor opens `/es/acerca-de/`
- **THEN** the About page shows in Spanish with `lang="es"`, and `/es/a-propos/` and `/es/about/` answer 404
