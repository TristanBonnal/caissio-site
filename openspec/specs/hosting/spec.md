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
