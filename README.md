# VAT Limousine – QA Automation Portfolio

## Project Overview

This project is a QA automation portfolio focused on testing a luxury vehicle booking web application using Playwright and TypeScript.

The project demonstrates practical software quality assurance skills, automated UI testing, test design, API mocking, and maintainable test automation practices.

## Technology Stack

- Playwright
- TypeScript
- JavaScript
- Node.js
- npm
- Git and GitHub
- GitHub Actions (Planned)
- Allure Reporting (Planned)

## Planned Testing Scope

- Authentication
- Form validation
- Navigation
- Luxury fleet
- Booking workflows
- User profile
- UI and functional testing
- Data-driven testing
- API mocking

## Production Safety Policy

The application operates in a live production environment. Therefore, all testing activities must follow strict safety requirements.

- No real OTP requests.
- No real email or SMS notifications.
- No real booking submissions.
- No real payment transactions.
- No real customer credentials.
- No unauthorized customer account or production data modifications.
- No unauthorized load or stress testing.
- No automatic CI execution against the production environment.

State-changing workflows will be tested using isolated mock responses or an authorized non-production environment.

Mocked tests do not verify actual backend processing or notification delivery.

## Planned Automation Framework

- Page Object Model (POM)
- Reusable test utilities
- Test fixtures
- Data-driven testing
- Network interception and API mocking
- Environment configuration
- Test reporting
- CI/CD integration

## Project Status

Under active development.

The automation framework is being developed incrementally alongside JavaScript, TypeScript, and Playwright learning.

Production safety safeguards must be implemented and verified before executing tests against the live application.

## Disclaimer

This repository is intended for educational and QA portfolio purposes. It is not an official automation repository maintained by the application owner. Testing must remain within authorized boundaries.
## Network Safety Implementation

The initial automation framework operates in an isolated offline testing mode.

The following safeguards are configured:

- Offline browser context.
- Default-deny HTTP request interception.
- WebSocket connection blocking.
- Service worker blocking.
- Custom Playwright safety fixture.
- Single-worker execution.
- Disabled automatic retries.
- Disabled automatic CI execution.

Initial safety smoke tests use isolated HTML content and reserved invalid domains.

These safeguards do not constitute a complete network security boundary. Direct API requests, custom browser contexts, Node.js networking, and other external communication mechanisms require separate controls.

Live production form submissions remain prohibited. Authentication and booking workflows will be tested using isolated mocks or an authorized non-production environment.

### Run Safety Tests

`npx playwright test tests/safety/network-safety.spec.ts`

### View Test Report

`npx playwright show-report`