# Playwright + TypeScript Test Automation Framework

![Playwright Tests](https://github.com/stanised/playwright-portfolio/actions/workflows/playwright.yml/badge.svg)

A production-style test automation framework showing how I structure **UI** and **API** tests with Playwright and TypeScript, running in **GitHub Actions** CI.

| Layer | Application under test |
|-------|------------------------|
| UI    | [saucedemo.com](https://www.saucedemo.com) – demo e-shop |
| API   | [restful-booker](https://restful-booker.herokuapp.com) – demo booking REST API |

## What this project demonstrates

- **Test plan with case IDs** (`docs/test-plans/`) and an automated **traceability check** in CI: every planned case has a test and every test has a case
- **API contract testing** with **zod** schemas: exact status, JSON content type and response shape in one assertion (`expectJson`)
- **Page Object Model** with a small shared `BasePage` and **user-facing locators** (`getByRole`, `getByPlaceholder`; test ids only where the app offers nothing better)
- **Custom fixtures** – page objects and API clients are injected into tests, no boilerplate
- **Authenticated session reuse** – a setup project logs in once and shares `storageState`
- **API testing** with a typed client, token auth, positive and negative cases, and a check that a rejected request really left the data unchanged
- **Automatic cleanup** – bookings created by a test are deleted in the fixture teardown, also when the test fails
- **Accessibility** checks with axe-core (WCAG 2.1 A/AA) guarding against new violations
- **Test data factories** – each test builds only the data it cares about
- **Data-driven tests** for validation scenarios
- **Cross-browser** runs (Chromium + WebKit)
- **Tagging** – every test has a layer tag (`@ui`, `@api`, `@a11y`) and `@smoke` or `@regression`
- **CI pipeline** – type check, tests, HTML report artifact, scheduled nightly run
- Traces, screenshots and video kept on failure for fast debugging

## Project structure

```
├── .github/workflows/playwright.yml   # CI pipeline
├── playwright.config.ts               # projects: ui-setup, ui-chromium, ui-webkit, api
├── docs/test-plans/portfolio.md       # test plan with case IDs and priorities
├── scripts/trace-check.mjs            # plan <-> test traceability check
├── src/
│   ├── api/BookingClient.ts           # API client (tracks created bookings for cleanup)
│   ├── api/schemas.ts                 # zod contract of the booking API
│   ├── api/assertions.ts              # expectJson(): status + content type + schema
│   ├── data/                          # test data & factories
│   ├── fixtures/index.ts              # custom test fixtures
│   └── pages/                         # page objects
└── tests/
    ├── auth.setup.ts                  # logs in once, saves session
    ├── api/booking.spec.ts
    └── ui/
        ├── accessibility.spec.ts      # axe-core scans + a11y/baseline.json
        ├── login.spec.ts
        ├── inventory.spec.ts
        └── checkout.spec.ts
```

## Getting started

```bash
npm ci
npx playwright install --with-deps
cp .env.example .env
```

## Running tests

| Command | What it runs |
|---------|--------------|
| `npm test` | everything |
| `npm run test:ui` | UI tests in Chromium and WebKit |
| `npm run test:api` | API tests |
| `npm run test:smoke` | only `@smoke` tests |
| `npm run test:a11y` | accessibility scans |
| `npm run trace:check` | every planned case has a test (runs in CI) |
| `npm run test:headed` | UI tests in a visible browser |
| `npm run report` | open the last HTML report |

## Design decisions

- **Locators** use `data-test` attributes (`testIdAttribute` in config) – stable and independent of styling.
- **Assertions live in tests, not in page objects** – page objects describe *how* to interact, tests describe *what* is expected.
- **API client returns raw responses** so tests can assert on status codes as well as bodies.
- **No hard waits** – only Playwright's auto-waiting and web-first assertions.
- **Contract first** – API responses are validated against strict zod schemas, so a renamed or extra field fails the test instead of slipping through.
- **Third-party demo apps** – security probes (injection, brute force, rate limiting) are deliberately not run against saucedemo or restful-booker; they belong only on systems you are authorised to test. Accessibility checks compare against a recorded baseline because the demo's existing issues cannot be fixed here.

## Contact

Stanislav Sedlák – QA Automation Engineer (Playwright, TypeScript, API & UI testing)
<!-- add LinkedIn / Upwork link -->
