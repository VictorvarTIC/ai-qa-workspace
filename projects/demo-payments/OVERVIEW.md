# Demo Payments — overview

> Fictional example project.

**What it is:** a service that takes client deposits and withdrawals through external payment
providers. Clients have a category that sets their deposit limits.

## Where it runs

| Environment | URL | Notes |
|---|---|---|
| Branch / feature | `https://<branch>.demo-payments.example.com` | per-branch deploy |
| Main / staging | `https://staging.demo-payments.example.com` | |
| Production | `https://pay.example.com` | smoke + key E2E by QA with test cards |

## How to reach it

- **API:** base `/<env>/api`, token auth. Docs at `/<env>/api/docs`.
- **Admin / UI:** `/<env>/admin`, sign in as an admin.
- **Database:** profile `DEMO` in `.env`, read-only.

## Related

- Repository: `https://git.example.com/demo/payments.git`
- Depends on: an external payment provider (sandbox on staging).
