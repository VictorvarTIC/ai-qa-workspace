# Demo Payments — critical paths

> Fictional example.

## Deposit end to end

- **Why it's critical:** no deposits = no revenue.
- **Steps:** create deposit session → provider page → pay → webhook → deposit `completed`.
- **Checks:** HTTP 201 on session; deposit row reaches `completed`; balance updated.
- **Known risks:** limits cached (`RISK_PATTERNS` — limit not applied immediately); synthetic
  callback can't finalize; duplicate/parallel deposits (idempotency).

## Withdrawal end to end

- **Why it's critical:** clients must be able to take their money out.
- **Steps:** request withdrawal → admin approve → provider payout → `paid`.
- **Checks:** request 201; status reaches `paid`; one payout per request.
- **Known risks:** double payout on parallel approve; rounding vs the provider amount.
