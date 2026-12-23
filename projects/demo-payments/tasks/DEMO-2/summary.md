# DEMO-2: Refund to the original payment method

> Fictional example.

## What changed

Refunds now return money to the method the client paid with, instead of a manual choice.

## What was tested

- Refund of a card deposit returns to the same card
- Refund amount equal to, and smaller than, the original deposit
- Refund of an already-refunded deposit is blocked
- Two refund requests for the same deposit sent at the same time

## Bugs found

- A second refund request sent in parallel created two refund records (no idempotency key).

## Risks and pitfalls

- The provider's rounding differed from ours by one cent on amounts with a currency
  conversion, so refunds must be compared to the provider amount, not the stored one.
- Refund status depends on a provider callback; a missing field in the callback left the
  refund stuck in "processing".
