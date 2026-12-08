# feedback Specification

## Purpose

Let visitors send a bug report, an idea or a question in their language, and get it to the maintainer, without third-party services.

## Requirements

### Requirement: Feedback page
Each language SHALL have a page at `/feedback/` under its prefix with a form: a required choice of subject (bug, idea, question, other), a required message of 10 to 2,000 characters, an optional e-mail address for a reply, and a send button; each field SHALL have a visible label and its errors SHALL be announced to assistive technologies. The page SHALL say what is collected and link to the privacy policy.

#### Scenario: Message too short
- **WHEN** a visitor sends a 5-character message
- **THEN** the form stays filled and says, next to the message field and in their language, that the message needs at least 10 characters

### Requirement: Sending works with and without JavaScript
A valid message SHALL be accepted and acknowledged with a thank-you message in the visitor's language, in place, without leaving the page. Sending SHALL need JavaScript: without it, the send button SHALL stay disabled and the page SHALL give the contact e-mail address instead. When the service cannot be reached, the visitor SHALL be told so and given the contact e-mail address.

#### Scenario: Without JavaScript
- **GIVEN** JavaScript is disabled
- **WHEN** a visitor opens `/en/feedback/`
- **THEN** the send button is disabled and the page gives `contact@caissio.app` to write to instead

### Requirement: Delivery to the maintainer
Each accepted message SHALL be stored on the site's server and e-mailed to the publisher's contact address within a minute, from an address on `caissio.app`, stating subject, message, language, the page the visitor came from, and the visitor's e-mail as reply-to when given; the visitor SHALL receive no automatic e-mail.

#### Scenario: Idea with reply address
- **WHEN** a visitor sends an idea with their e-mail address
- **THEN** the maintainer receives an e-mail within a minute whose reply goes to that address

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

### Requirement: Feedback data retention
Messages SHALL be deleted from the server 12 months after they are received; IP addresses SHALL be used only in memory for the hourly limit and never stored.

#### Scenario: Old message
- **WHEN** a message is 12 months old
- **THEN** it is no longer stored on the server
