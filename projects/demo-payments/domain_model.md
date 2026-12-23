# Demo Payments — domain model

> Fictional example.

## Entities

| Entity | What it is | Key fields | States |
|---|---|---|---|
| Client | a paying user | id, category, country | active / blocked |
| Deposit | an incoming payment | id, client_id, amount, currency | init → processing → completed / failed |
| Withdrawal | an outgoing payment | id, client_id, amount | requested → approved → paid / rejected |
| Refund | money returned for a deposit | id, deposit_id, amount | requested → processing → done / failed |

## Relationships

- A **Client** has many **Deposits** and **Withdrawals**.
- A **Refund** belongs to exactly one **Deposit** (amount ≤ the deposit).

## Deposit state machine

`init` → `processing` → `completed` (finalized by a provider webhook) or `failed`. The webhook
status is authoritative — a synthetic callback does not finalize a deposit.
