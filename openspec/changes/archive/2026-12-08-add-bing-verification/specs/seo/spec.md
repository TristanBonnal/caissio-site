# Spec Delta

## ADDED Requirements

### Requirement: Bing ownership verification
The site SHALL serve, at `https://caissio.app/BingSiteAuth.xml`, the verification file Bing Webmaster Tools issued for the maintainer's account (user code `1BD9589C4F1690ED2FCE459BEDEA428F`), unchanged, for as long as the site is registered there. The file SHALL NOT be listed in the sitemap.

#### Scenario: Bing checks ownership
- **WHEN** `https://caissio.app/BingSiteAuth.xml` is requested
- **THEN** it answers 200 with an XML document whose `user` element holds `1BD9589C4F1690ED2FCE459BEDEA428F`

#### Scenario: Not a page
- **WHEN** the sitemaps are read
- **THEN** none of them lists `/BingSiteAuth.xml`
