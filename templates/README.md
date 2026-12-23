# Templates and guides

Blank templates, rules and step-by-step guides for testing a task end to end. One template =
one step. The orchestrator over them is [WORKFLOW.md](WORKFLOW.md).

> **Rule #1.** Any write to the tracker / wiki / test management system goes to **review
> first**, and happens only after the user confirms.

All examples are fictional.

## 1. Intake and planning

| Template | Purpose |
|---|---|
| [TASK_INTAKE.md](TASK_INTAKE.md) | Identify the project and gather the task → summary |
| [TEST_PLAN.md](TEST_PLAN.md) | Test plan: scope, environments, estimates |

## 2. Test cases

| Template | Purpose |
|---|---|
| [TEST_CASES.md](TEST_CASES.md) | The test-case format (functional / boundary / negative / security) |
| [TEST_CASE_RULES.md](TEST_CASE_RULES.md) | Conventions: titles, steps, priorities, fintech, security |
| [TEST_CASE_EXAMPLES.md](TEST_CASE_EXAMPLES.md) | Reference cases to compare against |
| [TEST_CASE_REVIEW.md](TEST_CASE_REVIEW.md) | Raising generated/draft cases to the reference bar |
| [TMS_TEST_CASE.md](TMS_TEST_CASE.md) | Authoring/uploading cases to a test management system |

## 3. Reporting

| Template | Purpose |
|---|---|
| [RESULT_COMMENT.md](RESULT_COMMENT.md) | Result comment on the tested ticket |
| [REOPEN_COMMENT.md](REOPEN_COMMENT.md) | Reopen comment when a defect reproduces |
| [BUG_REPORT.md](BUG_REPORT.md) | Bug report structure |

## 4. Documentation

| Template | Purpose |
|---|---|
| [TASK_SUMMARY.md](TASK_SUMMARY.md) | The task context summary (`summary.md`) |
| [WIKI_PAGE.md](WIKI_PAGE.md) | Writing a QA wiki/reference page |
| [RTM.md](RTM.md) | Requirements traceability matrix |
| [API_COLLECTION.md](API_COLLECTION.md) | API test collection standard |
| [CI_AUTOTESTS.md](CI_AUTOTESTS.md) | Running and triaging CI autotests |
| [POST_MORTEM.md](POST_MORTEM.md) | Post-mortem after a significant task |

## 5. Type-specific testing guides

| Guide | When |
|---|---|
| [INTEGRATION_TESTING.md](INTEGRATION_TESTING.md) | Adding / changing a third-party integration |

## 6. Orchestrator and review

| Document | Purpose |
|---|---|
| [WORKFLOW.md](WORKFLOW.md) | The full task chain: who / what / when |
| [RELEASE_REVIEW.md](RELEASE_REVIEW.md) | Release context review |
| [RISK_PATTERNS.md](RISK_PATTERNS.md) | Reusable defect-pattern library |
| [ANTIPATTERNS.md](ANTIPATTERNS.md) | What not to do, in one scannable place |
