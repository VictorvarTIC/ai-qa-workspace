# Test case review — raising a case to the reference bar

Use when refining generated or draft cases (your own or a tool's) up to the reference bar
(`templates/TEST_CASE_EXAMPLES.md`). Adding missing steps and missing cases is expected, not
optional.

## Per-case checklist

0. **Layer vs task type (first, before polishing).** Decide which layer the case tests
   (API / UI / DB) and whether that matches the task and the stage scope (e.g. a service-level
   task on the branch → API cases, not UI/E2E). One layer per case. A case is a spec for an
   automation engineer to pick up months later — polishing won't fix a case on the wrong layer.
1. **Title** — action + object + key condition; consistent style.
2. **Preconditions** — environment/URL, access/role, concrete test data, required state. If
   there's a DB check, say which database and connection.
3. **Steps** — atomic, reproducible, real parameters, logical order, no duplicates. API: method
   + path + a multi-line JSON body. DB check: the query.
4. **Expected result on every step** — concrete and checkable (HTTP code + body, exact fields,
   row count, on-screen text).
5. **Completeness** — add missing steps/checks and missing cases (boundaries, negatives,
   timezone/DST, combinations, roles, validation).
6. **Component / classification** — set per your test management system's taxonomy.
7. **Issue link** — link the case to its ticket. *Often forgotten.*
8. **Expected result field** — the final expected result as its own field, not buried in steps.
   *Often forgotten.*
9. **Owner** — set on every reviewed/activated case. *Often forgotten.*
10. **Type** — manual.
11. **Active last** — flip to Active only after the content is finished.

> Items 7–9 are forgotten most often — check them on every case.

## Mechanics

- Pull the case from the TMS (name, preconditions, expected result, scenario) — don't work
  from memory.
- Propose the breakdown for **review as a table** (# / Action / Expected), plus new
  preconditions and expected result. Apply only after the user confirms.
- Write the scenario back, then read it back to verify (step count + text).
- **Before "done", check the rendering, not just the saved text:** no unfilled `<...>`
  placeholders (use real values), API bodies as multi-line JSON, steps readable cold.

## Run snapshot caveat

A run's steps are a frozen snapshot of the scenario at run time. Editing the case later does
not rewrite an existing run's steps — re-add the case to the run to re-snapshot, or accept the
historical snapshot (runs are historical by design).
