# Playwright + TypeScript example

A minimal, **runnable** reference for UI tests: a page object plus data-driven boundary cases.
It mirrors `templates/TEST_CASES.md` in code. The specs run against a small local mock server
(no backend needed), which Playwright starts automatically.

## Run it

```bash
cd examples/playwright-typescript
npm install
npx playwright install chromium
npm test          # starts the mock server, runs the specs
npm run typecheck # tsc --noEmit
```

To run the same specs against a real app instead of the mock:

```bash
BASE_URL=https://your-app.example npm test
```

## Layout

| Path | Purpose |
|---|---|
| `playwright.config.ts` | Base config + `webServer` that starts the mock |
| `mock-server/server.js` | Dependency-free mock of the app under test |
| `pages/deposit.page.ts` | Page object — selectors live here, not in tests |
| `tests/deposit.spec.ts` | Boundary + negative cases driven by a data table |

## Why it looks like this

- **Page object** keeps selectors in one place, so a UI change is a one-line fix.
- **Data-driven** cases (`for ... test(...)`) cover min, max, just-outside, zero, negative
  and extra-decimal amounts without copy-pasting a test body.
- **Local mock** means the example passes on a clean checkout — nothing external to reach.
