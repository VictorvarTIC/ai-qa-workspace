# Task workflow — the chain of actions

An orchestrator over the action templates. Each step links to its own template. Adapt the
tracker / test-management steps to the tools your team uses.

## The rule above all

**Before any write to the tracker or the test management system — show it for review, and
only write after the user confirms.** This covers: creating/editing test cases, setting run
results, comments, bugs, publishing the plan, changing fields.

## The chain (per stage: branch → main → prod)

| # | Action | Template |
|---|---|---|
| 1 | Intake: identify the service, gather context, summarize | `TASK_INTAKE.md` |
| 2 | Design test cases | `TEST_CASES.md` + `TEST_CASE_RULES.md` |
| 3 | Upload / refine cases in the test management system | `TMS_TEST_CASE.md` + `TEST_CASE_EXAMPLES.md` |
| 4 | Write the plan + estimates | `TEST_PLAN.md` |
| 5 | Run the cases and record results | — |
| 6 | Result comment on the tested ticket | `RESULT_COMMENT.md` |
| 7 | **Required:** write/update the task summary | `TASK_SUMMARY.md` |
| — | File a bug, if one is found | `BUG_REPORT.md` / `REOPEN_COMMENT.md` |

> **Don't skip step 7.** One ticket = one `summary.md`; extend the same file on reopen.

## Type-specific testing guides

Read in addition to the chain, when the task is of that type:
- adding / changing a third-party integration — `templates/INTEGRATION_TESTING.md`

## Keep it alive

Edit this file and the action templates as you learn: a new rule or step → update the
relevant template and, if needed, this chain. Details live in the templates, not here.
