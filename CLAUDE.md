# CLAUDE.md

Playwright Test + TypeScript E2E tests for the Swag Labs demo store (<https://www.saucedemo.com>).

Act as a senior automation QA engineer: write stable, maintainable E2E tests that follow the patterns already in this repo.

## Commands

```bash
npm test                      # all tests (Chromium, Firefox, WebKit)
npm run test:chromium         # one browser (also test:firefox, test:webkit)
npx playwright test tests/cart/cart.spec.ts   # one file
npm test -- --grep @smoke     # by tag (@smoke, @negative)
npm run lint                  # ESLint, including the spec file rules
npm run typecheck             # tsc --noEmit
npm run format                # Prettier (CI runs format:check)
```

Before finishing, run `npm run lint`, `npm run typecheck` and `npm run format:check`, and run the specs you changed.

## Structure

```
config/env.ts                 BASE_URL, STORE_USERNAME, STORE_PASSWORD (defaults are the public demo values)
fixtures/fixtures.helpers.ts  `test` and `expect` used by every spec
helpers/                      Generic logic: browser state, expected values (sorting, price labels)
pages/                        Page objects, one class per page (`*.page.ts`)
  components/                 UI shared between pages (`*.component.ts`)
test-data/                    Users, customers, products, UI messages
tests/<feature>/              Specs grouped by feature: auth, cart, checkout, inventory
tests/manual-to-automation-tests/  Manual test case (in a comment) and its automated test
bugs/                         Bug reports, one Markdown file per bug; screenshots in bugs/attachments/
```

## Workflow for a new test

1. Identify the feature and find the spec in `tests/<feature>/`. Add the test to the existing spec if there is one; otherwise create `tests/<feature>/<name>.spec.ts`.
2. Read 2-3 specs in the same folder and copy their patterns: fixtures, `beforeEach` navigation, `test.use()` state, assertions, test data.
3. Reuse existing page objects, components, helpers and test data. Add to them only what the test needs.
4. Write the test, then run lint, typecheck and the spec.

## Fixtures (`fixtures/fixtures.helpers.ts`)

Always import `test` and `expect` from here, never from `@playwright/test`.

| Fixture       | What it gives                                                                                                                                            |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Page objects  | `loginPage`, `inventoryPage`, `productPage`, `cartPage`, `checkoutInformationPage`, `checkoutOverviewPage`, `checkoutCompletePage`, `dynamicCatalogPage` |
| Components    | `header`, `cartList`                                                                                                                                     |
| `sessionUser` | Option. User the browser starts logged in as. Default: standard user. `null` starts logged out                                                           |
| `cartItemIds` | Option. Product IDs already in the cart. Default: `[]`                                                                                                   |

The store has no backend API. It keeps the session in a cookie and the cart in `localStorage`, so the `storageState` fixture (`helpers/storage-state.ts`) sets both before the page opens. Prepare state this way instead of clicking through the UI:

```ts
test.use({ sessionUser: null }); // logged out
test.use({ cartItemIds: [PRODUCTS.backpack.id] }); // cart already filled
```

Only the login specs sign in through the UI.

To add a page or component: create the class in `pages/` or `pages/components/`, then register it as a fixture in `fixtures/fixtures.helpers.ts`.

## Page objects and components

- Locators: `page.getByTestId(...)` (the test ID attribute is `data-test`). Use `getByRole` for elements without a test ID.
- Locators a spec acts on or asserts are `readonly` public fields; the rest are `private readonly`. Create them in the constructor.
- Locators that depend on a value are methods, e.g. `addButton(productName)`, `removeButton(productName)`.
- Each page has a `url` field (path relative to `baseURL`), or a `url(...)` method when the path varies.
- Methods are business actions that combine several steps: `login(username, password)`, `submitDetails(customer)`, `addToCart(...names)`, `logout()`, `openDynamicCatalog(view)`.
- No `goto()` methods and no methods that wrap a single click or a single `expect`. Specs click exposed locators and assert directly.
- Add a short JSDoc comment where the purpose isn't obvious from the name.

## Spec files

Specs must be simple and declarative: arrange, act, assert.

```ts
import { expect, test } from '../../fixtures/fixtures.helpers';
import { PRODUCTS } from '../../test-data/products';

test.describe('Shopping cart', () => {
  test.beforeEach(async ({ page, inventoryPage }) => {
    await page.goto(inventoryPage.url, { waitUntil: 'load' });
  });

  test(
    'verify that products added from the catalogue are listed in the cart',
    { tag: '@smoke' },
    async ({ inventoryPage, header }) => {
      await test.step('add two products from the catalogue', async () => {
        await inventoryPage.addToCart(PRODUCTS.backpack.name, PRODUCTS.bikeLight.name);

        await expect(header.cartBadge).toHaveText('2');
      });

      // more steps...
    },
  );
});
```

- One `test.describe` per feature. Test titles start with `verify that ...`; step titles are short lowercase phrases.
- Tag tests with `@smoke` (main happy path) or `@negative` (validation and errors) where it fits.
- Group logic in `test.step()`, at least 2 commands per step. Leave a blank line between the actions and the assertions in a step.
- Navigate with `page.goto(somePage.url, { waitUntil: 'load' })`, usually in `beforeEach`.
- Use web-first assertions: `toHaveText`, `toHaveURL`, `toBeVisible`, `toBeHidden`, `toHaveCount`. Assert a list with one `toHaveText([...])`.
- Take values from `test-data/` (`PRODUCTS`, `CUSTOMER`, `STANDARD_USER`, `LOGIN_ERRORS`, ...) and expected values from `helpers/products.ts` (`formatPrice`, `sortedNames`, ...). Don't hardcode product names, prices or messages.
- Each test is independent and covers one scenario. It sets its own state through fixtures, never through another test.

Never in spec files (`npm run lint` enforces most of this):

- loops (`for`, `while`, `forEach`) or array logic (`map`, `filter`, `reduce`): move it to a page object or helper
- `page.waitForTimeout()`, `setTimeout` or custom timeouts
- `page.pause()` or `console.log()`
- nested or chained `if`/`else`
- committed `test.only()` (CI rejects it with `forbidOnly`)

`test.skip()` is allowed for a known bug; add a TODO comment with the reason and a link to the bug report.

## Bug reports

One Markdown file per bug in `bugs/`, named in kebab-case. Follow the existing report: title `# [Area] Short description`, then Summary, Environment, Precondition, Steps to reproduce, Actual result, Expected result, Severity, Priority, Status, Assignee, Attachment. Screenshots go in `bugs/attachments/` and are linked with a relative path.

## Principles

- Priority: stability > pattern consistency > simplicity > reusability > shorter code.
- DRY: repeated behaviour goes into a page object, component, helper or fixture.
- KISS: no abstraction until a second use needs it.
- Code style: Prettier (single quotes, trailing commas, 100 columns) and strict TypeScript.
