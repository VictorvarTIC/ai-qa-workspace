# Running and triaging CI autotests

A guide for working with the automated tests in CI (Jenkins, GitLab CI, GitHub Actions). The
QA role here is usually: read everything (statuses, parameters, test report, console, runs) and
poll a build to completion — triggering/stopping a build may be the user's action if the
account lacks rights.

## Jobs → services + parameters

Keep a small table mapping each job to the service it tests and its key parameters, e.g.:

| Job | Service | Key parameters |
|---|---|---|
| `<app>-acceptance-tests` | the main app | `BRANCH_APP`, `BRANCH_AUTO`, `SLICE`, `WORKERS` |
| `<service>-acceptance-tests` | a service | `BRANCH`, `BRANCH_AUTO`, `RUN_API`, `RUN_INTEGRATION` |

Common parameters:
- `BRANCH_AUTO` — the test repo branch (the tests themselves). Usually the default branch.
- `BRANCH` — the **service** branch. **Empty often means main** — a frequent mistake when you
  meant a branch.
- A slice/suite selector to control depth (smoke vs a path slice).
- Integration/UI suites can be toggled off to skip a slow or environment-fragile set.

## Triaging failures — don't panic at the red count

Classify each failure:
1. **Infra** — DB not seeded, environment not ready, wrong branch parameter. Not a product bug.
2. **Stale snapshot / catalog** — the tests lag behind data that changed (new methods, new
   config). Update the snapshot, not the service.
3. **External sandbox flakiness** — third-party e2e stuck/timeout. Environment.
4. **Intended change / stale assertion** — confirm with the developer.
5. **Real regression** — confirm by comparing **main vs branch on the same case** (a case alive
   on both). Different results → regression; same → pre-existing / not this task.

Find a failed test's case id from the console output and open it in the TMS. Keep credentials
in the environment, never printed or committed.
