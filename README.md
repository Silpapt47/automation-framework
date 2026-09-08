# Playwright Automation Framework

A test automation framework built with **Playwright, TypeScript, Cucumber BDD, and API testing**, integrated with **GitHub Actions** for continuous integration.

The framework demonstrates UI automation, API validation, Page Object Model, authentication and session handling, BDD-based test organization, test tagging, reporting, and CI execution.

**Repository:** [github.com/Silpapt47/playwright-automation-framework](https://github.com/Silpapt47/playwright-automation-framework)

---

## Tech Stack

| Technology | Purpose |
|---|---|
| Playwright | UI automation and API testing |
| TypeScript | Automation development |
| Cucumber | BDD and Gherkin scenarios |
| Node.js | Runtime and package management |
| GitHub Actions | Continuous Integration |
| Git | Version control |

---

## Framework Structure

.github/workflows/    → GitHub Actions workflow
auth/                 → Authentication and session handling
data/                 → Test data
features/             → Cucumber feature files
fixtures/             → Reusable test fixtures
pages/                → Page Object classes
steps/                → Cucumber step definitions
support/              → Cucumber hooks and shared context
tests/                → Test-related resources
utils/                → Reusable utilities

---

## Test Coverage

### UI

- Successful login with valid credentials
- Login with invalid credentials
- Authenticated access to the inventory page
- Authentication and session handling

### API

- GET user successfully
- POST create a new user
- GET request for a non-existent user
- HTTP status code validation
- Response body validation

The framework includes both **positive and negative test scenarios** across UI and API layers.

---

## BDD & Test Tags

Tests are written using **Cucumber and Gherkin** and organized using tags.

### Smoke

Critical application flows are marked with `@smoke`.

Current smoke coverage:

- Successful login
- Authenticated inventory access

Run the smoke suite:

`npx cucumber-js --tags "@smoke"`

### Regression

Broader functional coverage is marked with `@regression`.

Run the regression suite:

`npx cucumber-js --tags "@regression"`

### All Tests

Run all scenarios:

`npx cucumber-js`

---

## Authentication & Session Handling

Authentication is handled through the Playwright browser context and shared Cucumber `CustomWorld`.

The framework separates authentication, browser setup, page interactions, and test scenarios so that authenticated flows can reuse the required session state.

Sensitive credentials are supplied through environment variables and GitHub Actions secrets rather than being stored in the repository.

---

## API Testing

API testing is implemented using Playwright's API capabilities.

The framework validates both response status codes and response payloads.

Example scenarios include:

- Successful GET request
- Successful POST request
- Invalid user request returning an error response

This allows API validation to be performed alongside UI automation within the same BDD framework.

---

## Reporting & Artifacts

Cucumber generates an HTML execution report:

`reports/cucumber-report.html`

GitHub Actions uploads the Cucumber report as a build artifact.

Playwright test results and diagnostic artifacts are also collected from:

`test-results/`

`playwright-report/`

Artifacts are configured to be uploaded even when tests fail, making them available for troubleshooting CI failures.

---

## GitHub Actions

The project uses GitHub Actions for continuous integration.

The workflow is located at:

`.github/workflows/playwright.yml`

### CI Flow

**Checkout → Setup Node.js → Install dependencies → Install Playwright → Run smoke tests → Generate report → Upload artifacts**

The workflow runs automatically when:

- Changes are pushed to `main`
- A pull request targets `main`

The CI pipeline currently runs the smoke suite to provide a fast validation of the critical application flows.

---

## Environment Configuration

The framework uses environment variables for application, API, and authentication configuration.

Example variables:

`BASE_URL`

`API_BASE_URL`

`SAUCE_USERNAME`

`SAUCE_PASSWORD`

Sensitive values should be configured locally through environment configuration or through GitHub Actions secrets and should never be committed to source control.

---

## Framework Design

The framework follows a modular design with clear separation of responsibilities:

| Layer | Responsibility |
|---|---|
| Feature files | Business-readable test scenarios |
| Step definitions | Test implementation |
| Page Objects | UI interaction logic |
| API layer | API requests and validation |
| Data | Test data |
| Support | Hooks and shared test context |
| Auth | Authentication and session handling |
| Fixtures | Reusable test setup |
| Utils | Common utilities |
| GitHub Actions | CI execution and artifact collection |

---

## Quality Strategy

The framework combines:

- Smoke testing for critical flows
- Regression testing for broader coverage
- Positive and negative testing
- UI and API automation
- Authentication/session validation
- Automated CI execution
- Test reporting and diagnostic artifacts

The goal is to keep the framework **maintainable, reusable, and suitable for continuous integration** without unnecessary complexity.

---

## Future Enhancements

Potential future improvements include:

- Cross-browser CI execution
- Environment-specific configurations
- Additional API validation
- Enhanced reporting
- Scheduled regression execution
- Expanded edge-case coverage

---

## Author

**Silpa P T**

SDET | Test Automation | Playwright | TypeScript | Selenium | Java | API Testing | BDD