# Test cases in the test management system

Generic guidance for authoring and uploading manual cases to a test management system (TMS),
e.g. Allure TestOps, TestRail, Zephyr, Xray. Case format: `templates/TEST_CASES.md`; rules:
`templates/TEST_CASE_RULES.md`; review: `templates/TEST_CASE_REVIEW.md`.

## Hierarchy

Most TMSs organize cases in a tree. A common shape:

```
Feature → Story (the ticket) → Component → Test case
```

Map each case to its feature/component using your test management system's own taxonomy. Set
the component alongside the existing feature/story values (don't overwrite them), keep one
component per case, and pick the most specific that matches the layer being tested.

## Each case carries

- **Name** — the case title (no `TC-N` prefix).
- **Preconditions** — environment, access/role, test data, required state.
- **Steps** — action + expected result per step.
- **Expected result** — the final expected result, as its own field.
- **Issue link** — a link to the ticket (`type = issue`). *Often forgotten.*
- **Tags** — module, test type, region, as applicable.
- **Owner** — the reviewer/author. *Often forgotten.*
- **Status** — Draft for new cases, Active after review.
- **Type** — manual.

## Upload then refine

1. Upload the cases (most TMSs take an import, an API, or manual entry).
2. Refine each to the reference bar — see `templates/TEST_CASE_REVIEW.md`. Adding missing
   steps and cases is expected.
3. Flip to **Active last**, once the content is done.

## Review before writing

Show a summary of the edits (name / steps / added cases / component) for review first; apply
after the user confirms.
