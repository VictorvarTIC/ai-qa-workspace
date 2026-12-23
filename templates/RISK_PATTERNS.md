# Risk patterns

A reusable library of defect patterns to check against. Add a new entry whenever a
non-obvious bug is found, so the next similar task starts with the risk already known.

Each entry: **symptom -> cause -> what to check** in one line, plus an example ticket.

## Money and amounts

- **Extra decimal places accepted** -> client-side validation only -> send `10.001`, `10.1234`; the server must reject or round explicitly. (DEMO-1)
- **Rounding direction differs between services** -> each service rounds independently -> compare the stored amount against the provider's amount to the cent.
- **Zero or negative amount** -> missing lower bound -> send `0`, `-1`, `0.00`; expect a clear validation error, not a silent pass.
- **Currency mismatch** -> amount and currency validated separately -> send a valid amount with the wrong currency for the method.

## Limits and configuration

- **Limit change not applied immediately** -> limits are cached -> change the limit, then test without waiting for the cache to expire. (DEMO-1)
- **Limit bypassed for special accounts** -> test or VIP flags skip the check -> verify boundaries with the flag both set and unset.

## Concurrency and duplicates

- **Double charge / double record** -> no idempotency key or lock -> send the same request twice, and twice in parallel; expect one result.
- **Stale form state** -> the underlying entity changed while the form was open -> change a dependency (category, limit, status) mid-flow, then submit.

## Status and callbacks

- **Status stuck or wrong after a callback** -> callback and internal state updated separately -> replay the callback; the final status must match the operation.
- **Incomplete callback crashes the handler** -> missing field not guarded -> send a callback with a required field removed; expect a handled error, not a 500.

## Access and data

- **Access to another user's object** -> object id trusted from the request -> request an id that belongs to a different user (IDOR).
- **Sensitive data in logs or responses** -> verbose logging -> grep responses and logs for tokens, card numbers and personal data.
