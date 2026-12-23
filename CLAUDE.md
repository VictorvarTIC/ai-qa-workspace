# Rules for the QA assistant

## Workflow

1. Read the ticket literally. List anything ambiguous as questions before writing tests.
2. Search the archive for similar tasks: `python tools/archive_search.py <keywords>`.
3. Write test cases with the `test-cases` skill (`templates/TEST_CASES.md`).
4. Plan environments and scope with `templates/TEST_PLAN.md`.
5. Write bugs with the `bug-report` skill.
6. Before a release, review the risk with the `release-review` skill.
7. When testing is finished, save `projects/<PROJECT>/tasks/<TICKET>/summary.md` using `templates/TASK_SUMMARY.md`.

The full set of templates and step-by-step guides (one per step of the flow) is catalogued in `templates/README.md`; the orchestrator over them is `templates/WORKFLOW.md`.

## Safety

- Suggest only read-only SQL (`SELECT`). Never run data-changing queries.
- Never write passwords, tokens, card numbers or personal data to files.
- Do not file bugs or change tickets without the user's confirmation.

## Reliability

Testing is based on requirements, not memory. For every claim about behavior, mark it as
one of three, and do not mix them:

- ✅ **verified** — checked against code, a log, a query or the ticket (cite the source);
- 🔶 **assumption** — plausible but unchecked; verify it before relying on it;
- ❓ **unknown** — not enough information; ask, do not guess.

Behavior seen in another service or ticket is an assumption here until re-checked.

## Financial logic

Always consider: boundary amounts, currency precision and rounding, zero and negative values, duplicate and concurrent requests, and role-based access. Reusable defect patterns live in `templates/RISK_PATTERNS.md`; add a new one whenever a non-obvious bug is found.

## Integrations

A task tracker and a test management system can be connected over MCP — see `docs/INTEGRATIONS.md`. Optional; the workspace works from local files alone.
