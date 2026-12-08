# Spec Delta

## MODIFIED Requirements

### Requirement: Sending works with and without JavaScript
A valid message SHALL be accepted and acknowledged with a thank-you message in the visitor's language, in place, without leaving the page. Sending SHALL need JavaScript: without it, the send button SHALL stay disabled and the page SHALL give the contact e-mail address instead. When the service cannot be reached, the visitor SHALL be told so and given the contact e-mail address.

#### Scenario: Without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens `/en/feedback/`
- **THEN** the send button is disabled and the page gives `contact@caissio.app` to write to instead

### Requirement: Spam filtering without captcha
The service SHALL silently discard a message whose hidden field is filled, that carries no load time or a load time less than 3 seconds before sending, whose reply address or text holds a domain imitating caissio (containing `caissio`, other than `caissio.app` and its subdomains), or that pitches search indexing or SEO together with a link; it SHALL refuse more than 5 messages per hour from one IP address with a message asking to try later; it SHALL use no third-party captcha or service.

#### Scenario: Bot fills every field
- **WHEN** a request fills the hidden field
- **THEN** it gets the same thank-you answer and no e-mail is sent

#### Scenario: Bot posts straight to the service
- **WHEN** a request carries no load time
- **THEN** it gets the same thank-you answer and no e-mail is sent

#### Scenario: Search-index pitch
- **WHEN** a message from `domains@search-caissio.app` offers to add caissio.app to Google's index through `indexhelper.live`
- **THEN** it gets the same thank-you answer and no e-mail is sent
