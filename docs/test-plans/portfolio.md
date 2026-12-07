# Test plan: portfolio demo suite

Applications under test: [saucedemo.com](https://www.saucedemo.com) (UI) and [restful-booker](https://restful-booker.herokuapp.com) (API).
Both are public third-party demo services, so the plan covers functional behaviour only. Security probes (injection, brute force, rate limiting) are deliberately out of scope: they must only run against systems you own or are authorised to test.

Case ID format: `<AREA>-<LAYER>-<NNN>`. Test titles start with the case ID; `npm run trace:check` verifies that every case has a test and every test has a case.

## UI: login (saucedemo)

| ID | Priority | Case | Technique |
|---|---|---|---|
| LOGIN-UI-001 | P0 | Standard user logs in and lands on the product list | happy path |
| LOGIN-UI-002 | P1 | Locked out user is rejected with an explanatory error | negative |
| LOGIN-UI-003 | P1 | Empty username shows "Username is required" | equivalence partitioning |
| LOGIN-UI-004 | P1 | Empty password shows "Password is required" | equivalence partitioning |
| LOGIN-UI-005 | P1 | Wrong password shows a credentials mismatch error | negative |

## UI: inventory

| ID | Priority | Case | Technique |
|---|---|---|---|
| INV-UI-001 | P0 | Product list shows all 6 products | happy path |
| INV-UI-002 | P2 | Sorting by price low to high orders the prices ascending | state transition |
| INV-UI-003 | P2 | Sorting by price high to low orders the prices descending | state transition |
| INV-UI-004 | P1 | Cart badge counts added products | happy path |

## UI: checkout

| ID | Priority | Case | Technique |
|---|---|---|---|
| CHK-UI-001 | P0 | User completes an order end to end | happy path |
| CHK-UI-002 | P1 | Checkout requires a postal code | negative |

## Accessibility

| ID | Priority | Case | Technique |
|---|---|---|---|
| A11Y-UI-001 | P2 | Login page has no new WCAG 2.1 A/AA violations against the recorded baseline | axe-core scan |
| A11Y-UI-002 | P2 | Product list has no new WCAG 2.1 A/AA violations against the recorded baseline | axe-core scan |

## API: bookings (restful-booker)

| ID | Priority | Case | Technique |
|---|---|---|---|
| BKG-API-001 | P0 | Create a booking; the response and the stored booking match the contract and the sent data | happy path, contract |
| BKG-API-002 | P1 | Update a booking with a valid token | happy path, contract |
| BKG-API-003 | P0 | Update without a token is rejected with 403 | authentication |
| BKG-API-004 | P1 | Delete a booking; it is no longer retrievable | happy path |
| BKG-API-005 | P2 | Unknown booking id returns 404 | negative |
| BKG-API-006 | P1 | Authentication with wrong credentials returns no token | negative, authentication |
