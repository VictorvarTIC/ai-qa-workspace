# Testing a third-party integration

**When:** a task adds or changes an integration with an external provider (a payment provider,
KYC vendor, messaging gateway, …), often through an aggregator/adapter service. This is a
checklist and an order of work; provider-specifics (sandbox, test data, flows) live in the
project's notes.

## Principles

- **The requirements are the reference** (ticket spec + provider docs/sandbox + code), not
  memory. Mark each claim ✅ verified / 🔶 to verify / ❓ unknown.
- **Three layers:** your app ↔ adapter/aggregator ↔ provider. On a failure, localize which
  layer breaks.
- **Errors go through the logs** (outbound request + provider response), don't guess by analogy.
- **Clean reproduction before filing a bug:** rule out test-data artifacts first.
- **Main ≠ branch** for DTOs/config; mask secrets and personal data.

## 1. Gather the requirements (from sources, not memory)

- The provider's **alias/identifier** on each side (they often differ between app and adapter —
  that is expected, not a bug; verify the pair).
- Client-facing names and i18n keys; currencies; the full country/region list (check by
  **count** — easy to lose in a copy).
- Limits (min/max) for each direction; the **operation type** (deposit / withdrawal / refund);
  commissions.

## 2. Operation type → mechanism

| Type | Mechanism | Key condition |
|---|---|---|
| Deposit / inbound | session → checkout → provider page → webhook | test data, currencies, finalized by webhook |
| Withdrawal / outbound | payout request | payout enabled on the provider account |
| Refund | refund against the original | the original exists and is in a refundable state |

## 3. Config pre-check (before running)

- The app points at the **branch** of the adapter service, not another environment.
- Aliases, strategy/class, group, enabled flags.
- Currencies, limits, countries — and the **cross-check**: limits/currencies/countries/
  commission/type must **match on both sides** (app and adapter). A mismatch is a bug.
- Credentials come from a secret store, not the DB or a migration.
- Commissions are often 0 on the branch (configured on prod) — don't double-count.

## 4. Scope by environment

- **Branch** = adapter API + end-to-end through the app.
- **Main** = API + admin UI.
- **Prod** = end-to-end by QA (test client + test data) + config/commission checks; provider
  keys/config are set by a manager (only that is delegated).

## 5. Client data: provider ↔ adapter ↔ app

A top source of integration bugs: the app sends one set of client fields, the adapter accepts
its own set, the provider requires its own (mandatory/format). Build a **matrix** of the three
and look for gaps.

- Discover the provider's requirements from its docs and by probing its sandbox with
  incomplete data and reading the 422 (it lists required/invalid fields and limits).
- Discover the adapter's contract from its API docs (the create-session DTO).
- Discover what the app actually sends (check the branch — main ≠ branch).
- **Gaps:** a field mandatory for the provider but optional/not sent by the app → error.
  Format/length mismatches. Country-specific required fields.

## 6. Negative checks (per endpoint)

Per POST field: wrong type, missing required, bounds (min − 1 / max + 1 / 0), enum out of
range, no auth → expect **4xx, not 500**. A 500 on bad input is an integration bug. Run the
project's risk patterns (`templates/RISK_PATTERNS.md`) against the integration.

## 7. Finalization and webhooks

- The webhook signature is validated; the order is finalized by the **real** provider status
  (re-queried, not forgeable) — a synthetic "success" callback does not prove the flow.
- Webhook delivery differs by environment; confirm callbacks actually reach the branch/staging
  origin (a proxy/CDN can intercept them).

## 8. Isolation and regression

- Region isolation: the method isn't visible to other regions.
- Country isolation: a client outside the list doesn't see it.
- Regression: existing integrations still work after the change.

## 9. Ask up front (fewer round-trips)

Is payout enabled on the provider account? Is the webhook activated on staging/prod? Are
credentials provisioned per environment? Who configures commissions? Does the sandbox support
the needed scenarios (partial refund, 3DS)?
