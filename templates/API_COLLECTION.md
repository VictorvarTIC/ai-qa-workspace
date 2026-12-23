# API collection standard

Conventions for API test collections (Postman / newman, or any runner). Goal: a collection
that is **self-contained**, covers **positive and negative**, runs in CI without manual steps,
and keeps **no secrets in the file**.

## Where it lives

- Collection per task; **one environment file per service** (don't multiply environments per
  task). Branch / main / prod differ only by `baseUrl` in the environment, not by collection.
- Keep collection and environment files git-ignored or in a dedicated API workspace, not mixed
  with secrets.

## Auth

- Put credentials in **environment variables** (`{{appId}}`, `{{token}}`, `{{baseUrl}}`),
  never in the collection file.
- Prefer the simplest auth that works on the test environment; fragile in-script signing tends
  to cause flaky 401s — use a built-in auth scheme when you can.

## Self-containment

- A **seed** folder creates its own data through real endpoints, in the states the tests need.
- **Find ids dynamically** after seeding and store them in a collection variable — don't
  hard-code ids.
- Chain values through collection variables. Make unique keys (`{{$guid}}` / timestamp) so a
  rerun doesn't collide.
- Keep **output/chained** variables (ids the tests write) **out of the environment file** — an
  empty env key overrides the collection variable and breaks the chain.

## Request body

- A **valid JSON** body (method + path + headers + body), not prose.
- A **negative = the same valid body with one changed field**, so it fails for that reason.
- Send all **required** nested objects.

## Assertions in every request

1. Response **code**.
2. Key response **field values**, not just presence.
3. **Persistence** — after a POST, GET and confirm it saved.
4. Partial-update semantics where they apply (`null` = "don't change" vs `''`).
5. For money: minor units, decimal precision, currency.

## Coverage — positive + negative (required)

**Positive:** successful create/read/update, all branches of the logic (roles, statuses,
currencies, regions), boundary valid values.

**Negative — a checklist per tested POST field:**
- **Wrong data type** for each field → expect 422. Required for all POST fields.
- **Length / value bounds** — min − 1, max + 1, 0.
- **Enum out of range** → 422.
- **Missing required** → 422.
- **Empty string vs null** — distinguish them.
- **Auth** — no token → 401; expired token → 401.
- **Stale version / race** → 409.
- **Forbidden transition / role** → 409 / 403.

## Run

Run the whole collection headless (e.g. `newman run ... --insecure` against a self-signed
staging cert). **Ready = all assertions green, 0 failed.** Triage failures: product bug vs
stale test.

## Before handover

- [ ] No secrets in the collection file.
- [ ] Self-contained (seed + dynamic id lookup, no hard-coded ids).
- [ ] Positive across all logic branches.
- [ ] Negative per POST field: wrong type + bounds + enum + required + 401/409/403.
- [ ] Assertions check values and persistence, not just the code.
- [ ] Headless run → 0 failed.
