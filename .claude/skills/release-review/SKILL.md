---
name: release-review
description: Review a set of tickets going out in a release for risk before it ships. Use when the user gives a list of release tickets or asks for a release risk review.
---

# Release review

Goal: surface the riskiest changes in a release so testing effort goes where it matters.

1. Collect the tickets in the release. Group them by the area or service they touch.
2. For each group, search the archive for related past tasks:
   `python tools/archive_search.py <keywords>`. Reuse their known risks.
3. Run every change against `templates/RISK_PATTERNS.md`. For each pattern that applies,
   state how this release could trip it.
4. Rank the findings:
   - ✅ **verified** — checked against code, a log or a query (cite the source);
   - 🔶 **to verify** — plausible, needs a manual check;
   - ❓ **unknown** — not enough information; ask.
5. Output a short risk list: ticket, area, risk, status, and the check that would confirm it.
6. Do not change tickets or file bugs here. Hand the list to the user for review.

When a release turns up a new, non-obvious failure, add it to `templates/RISK_PATTERNS.md`.
