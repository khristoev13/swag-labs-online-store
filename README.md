# Swag Labs Online Store: E2E Tests

[![Playwright Tests](https://github.com/khristoev13/swag-labs-online-store/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/khristoev13/swag-labs-online-store/actions/workflows/playwright.yml)

Playwright Test + TypeScript tests for <https://www.saucedemo.com/>.

## Highlights

- **State injection instead of UI setup:** fixtures write the session cookie and the cart in `localStorage` before the page opens, so tests start logged in with a filled cart and only the login specs go through the login form ([`helpers/storage-state.ts`](helpers/storage-state.ts)).
- **Spec rules enforced by lint:** custom ESLint rules reject loops, timeouts, `console.log()` and `page.pause()` in spec files, so specs stay declarative ([`eslint.config.mjs`](eslint.config.mjs)).
- **Cross-browser:** every test runs on Chromium, Firefox and WebKit.
- **Bug reports:** issues found in the store are written up with steps to reproduce, expected results and screenshots ([`bugs/`](bugs/)).

## Playwright HTML test report

![Playwright HTML report: 51 tests passed across Chromium, Firefox and WebKit](docs/test-report.png)

## Setup

Requires Node.js 20 or newer.

```bash
npm install
npx playwright install
```

## Run

| Command                 | What it does                      |
| ----------------------- | --------------------------------- |
| `npm test`              | All tests (all browsers)          |
| `npm run test:chromium` | Chromium only                     |
| `npm run test:firefox`  | Firefox only                      |
| `npm run test:webkit`   | WebKit only                       |
| `npm run test:headed`   | With a visible browser            |
| `npm run test:ui`       | Playwright UI mode                |
| `npm run test:debug`    | Step through with the Inspector   |
| `npm run report`        | Open the last HTML report         |
| `npm run lint`          | ESLint, including spec file rules |
| `npm run typecheck`     | TypeScript check                  |
| `npm run format`        | Format all files with Prettier    |
| `npm run format:check`  | Check formatting (runs on CI)     |

Run tests by tag:

```bash
npm test -- --grep @smoke     # smoke tests
npm test -- --grep @negative  # negative tests
```

## Structure

```
bugs/                          Bug reports, one Markdown file per bug
  attachments/                 Screenshots linked from the reports
config/                        Environment settings
docs/                          Images used in this README
fixtures/                      `test` and `expect` used by every spec
helpers/                       Generic logic (browser state, expected values)
pages/                         Page objects
  components/                  UI shared between pages
test-data/                     Users, customers, products, messages
tests/                         Specs, grouped by feature
  manual-to-automation-tests/  Manual test cases with their automated tests
playwright.config.ts
```

## Configuration

The defaults in `config/env.ts` are the public demo values. To override them, copy `.env.example` to `.env`.

## Test state

The store has no backend API. It keeps the session in a cookie and the cart in `localStorage`, so the fixtures set both before the page opens instead of clicking through the UI.

Tests start logged in as the standard user with an empty cart. Change that per file or `describe` block:

```ts
test.use({ sessionUser: null }); // logged out
test.use({ cartItemIds: [PRODUCTS.backpack.id] }); // cart already filled
```

Only the login specs sign in through the UI.

## Conventions

- Import `test` and `expect` from `fixtures/fixtures.helpers`, not from `@playwright/test`.
- Locators and UI actions go in page objects, and UI shared between pages in `pages/components/`. Generic logic goes in helpers or fixtures.
- Page objects have no `goto()` or one-click methods. Specs call `page.goto(somePage.url, { waitUntil: 'load' })` and click exposed locators.
- Group test logic with `test.step()`.
- Assertions go in specs, using web-first assertions such as `await expect(locator).toHaveText()`.
- Spec files must not contain loops, timeouts, `console.log()` or `page.pause()`. `npm run lint` enforces this.

To add a page: create a class in `pages/`, then register it as a fixture in `fixtures/fixtures.helpers.ts`.

## Bug reports

Bugs found in the store are reported in [`bugs/`](bugs/), one Markdown file per bug.

## Manual to automation

Manual test case for the Dynamic Catalog spinner (switching the view from Lazy Load to Spinner) and its automated test: [`tests/manual-to-automation-tests/manual-to-automation.spec.ts`](tests/manual-to-automation-tests/manual-to-automation.spec.ts).
