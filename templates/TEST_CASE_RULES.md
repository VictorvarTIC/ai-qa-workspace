# Test case rules — conventions

Shared conventions for writing test cases. The format itself is in `templates/TEST_CASES.md`;
the reference quality bar is in `templates/TEST_CASE_EXAMPLES.md`.

## Title

- Action + object + key condition. Concise, the point in the first word.
- No ordinal prefix (`1.`) and no `[tag]` in the title. Don't start with "Check".

## Steps

- One step = one atomic action. Not "open, fill in and submit".
- Every step has an **observable** expected result: UI state, a field value, an HTTP status,
  a DB row. Never "works correctly" / "no errors" / "saved successfully".
- **API steps:** method + path + auth header + a **valid JSON body**, not prose `key=value`.
  A negative = the same valid body with **one** field changed, so it fails for that reason.
- **DB checks:** the query in the step; what it must return in the expected result.

## Priorities

- **P1** — blocker: money, auth, data loss, security.
- **P2** — important: main business path, boundaries, integrations.
- **P3** — low: edge cases, UX, cosmetics.
- Balance: keep P1 ≤ ~30% of a set. Every set has at least one negative and one boundary case.

## Weak → strong expected results

| ❌ Weak | ✅ Strong |
|---|---|
| "Form is valid" | "No error messages; Save is enabled" |
| "Saved successfully" | "A 'Saved' toast appears; the row shows up in the list" |
| "Works correctly" | A concrete UI / API / DB state |
| "No errors" | "HTTP 200; the body contains the new `id`; status `active`" |

## Uncertainty markers

When a requirement is missing, don't invent — mark it, and keep the marker through review:
- `[GAP]` — requirement absent; the case can't be written.
- `[UNCERTAIN]` — source exists but the logic is ambiguous.
- `[CONFLICT]` — sources disagree.

## Money / fintech (for any amount field)

Cover `0`, negative, `min − 0.01`, `min`, `max`, `max + 0.01`, and a very large value. Check
currency precision and rounding, concurrent/duplicate requests, and role-based access.

## Security (where there are forms or APIs)

Injection into text fields (XSS, HTML, SQL), over-long input, output escaping; for APIs:
no-auth → 401, another user's token → 403, another user's id → 403 (IDOR), rate limiting,
mass assignment of forbidden fields.

## Regression zones

When these change, add regression cases: auth/sessions, money operations, registration,
API response shape (backward compatibility), DB schema changes.
