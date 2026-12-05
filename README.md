# Playwright + TypeScript Test Automation Framework

![Playwright Tests](https://github.com/stanised/playwright-portfolio/actions/workflows/playwright.yml/badge.svg)

A production-style test automation framework showing how I structure **UI** and **API** tests with Playwright and TypeScript, running in **GitHub Actions** CI.

| Layer | Application under test |
|-------|------------------------|
| UI    | [saucedemo.com](https://www.saucedemo.com) – demo e-shop |
| API   | [restful-booker](https://restful-booker.herokuapp.com) – demo booking REST API |

## What this project demonstrates

- **Page Object Model** with a small shared `BasePage`
- **Custom fixtures** – page objects and API clients are injected into tests, no boilerplate
- **Authenticated session reuse** – a setup project logs in once and shares `storageState`
- **API testing** with a typed client, token auth, positive and negative cases
- **Test data factories** – each test builds only the data it cares about
- **Data-driven tests** for validation scenarios
- **Cross-browser** runs (Chromium + WebKit)
- **Tagging** (`@smoke`) for fast feedback runs
- **CI pipeline** – type check, tests, HTML report artifact, scheduled nightly run
- Traces, screenshots and video kept on failure for fast debugging

## Project structure

```
├── .github/workflows/playwright.yml   # CI pipeline
├── playwright.config.ts               # projects: ui-setup, ui-chromium, ui-webkit, api
├── src/
│   ├── api/BookingClient.ts           # API client
│   ├── data/                          # test data & factories
│   ├── fixtures/index.ts              # custom test fixtures
│   └── pages/                         # page objects
└── tests/
    ├── auth.setup.ts                  # logs in once, saves session
    ├── api/booking.spec.ts
    └── ui/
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
| `npm run test:headed` | UI tests in a visible browser |
| `npm run report` | open the last HTML report |

## Design decisions

- **Locators** use `data-test` attributes (`testIdAttribute` in config) – stable and independent of styling.
- **Assertions live in tests, not in page objects** – page objects describe *how* to interact, tests describe *what* is expected.
- **API client returns raw responses** so tests can assert on status codes as well as bodies.
- **No hard waits** – only Playwright's auto-waiting and web-first assertions.

## Contact

Stanislav Sedlák – QA Automation Engineer (Playwright, TypeScript, API & UI testing)
<!-- add LinkedIn / Upwork link -->
