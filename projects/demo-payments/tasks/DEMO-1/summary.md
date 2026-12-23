# DEMO-1: Deposit limit per client category

> Fictional example.

## What changed

The minimum and maximum deposit amounts now depend on the client category.

## What was tested

- Amounts at the limits and 0.01 outside them
- Changing the client category while the deposit form is open
- Two deposits sent at the same time

## Bugs found

- The form accepted an amount with three decimal places and rounded it silently.

## Risks and pitfalls

- Limits are cached, so a changed limit may not apply immediately.
