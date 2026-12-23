---
name: test-cases
description: Generate structured test cases from a ticket or requirement. Use when the user asks for test cases, a checklist or test coverage.
---

# Test cases

1. Extract every explicit condition from the ticket. Do not invent requirements.
2. List open questions first if anything is ambiguous.
3. Use `templates/TEST_CASES.md` for the structure.
4. Group the cases: Functional, Boundary, Negative, Security (where relevant).
5. Give each case an ID, preconditions, numbered steps and an expected result.
6. For amounts, cover: minimum, maximum, just outside each limit, zero, negative, and extra decimal places.
7. Cross-check the change against `templates/RISK_PATTERNS.md`.
8. Finish with regression risks: which existing features the change could break.
