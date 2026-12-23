# Release context review

A periodic review after a release: from the list of release tickets, update project context
**only for the affected services** (a delta, not a blind sweep), run the risk-pattern library,
and report findings/risks. Paired with the `release-review` skill and
`templates/RISK_PATTERNS.md`.

> Review-before-write applies: the delta report goes to review first; context edits and bug
> filing only after a go-ahead. Commit via a branch + merge request, never straight to main.

## Input

A saved filter / query / list of the release's tickets (e.g. `fixVersion = <release>`).

## Procedure

### 1. Collect the release tickets
Group them by **project / service**. The result is the list of **affected services** (leave the
rest alone).

### 2. Per affected service — the delta
- Read the tickets (description / AC / "done" comments) + the MR diffs → what actually changed.
- Pull the latest code for the service.
- **Targeted drift check** (only the changed areas, with proof `file:line` / a DB row):
  API routes, DB schema, domain model — update **only real discrepancies**, don't rewrite docs.

### 3. Risks and findings (library + static)
Run `templates/RISK_PATTERNS.md` against each ticket's delta:
- **✅ static findings** — discrepancies confirmed without a run (grep + DB + API spec), e.g.
  code reads a column that doesn't exist → a bug candidate, with proof.
- **🔶 risk flags** — "this tends to break here, check X" — hypotheses for a manual run.
- **❓ missing data** — what to clarify.
A real bug = reproduced. The review yields candidates and risks, not "confirmed bugs".

### 4. Summaries
Check each tested release ticket has a `summary.md`; create the missing ones.

### 5. Delta report → review → commit
Report: **affected services** · **context updates** (what / proof) · **risks and findings**
(✅/🔶/❓) · **summaries**. After a go-ahead, apply context edits; file ✅ findings as bugs
(on review). One merge request.

### 6. Self-learning
Add new defects/pitfalls from this release to `templates/RISK_PATTERNS.md` (signature → how to
check → example). Over time the signatures grow and reviews get sharper.

## Scope

Usually 1–3 services per release. A full sweep across all projects is quarterly / on request.
