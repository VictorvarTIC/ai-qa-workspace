# Reopen comment (defect still reproduces on retest)

**When:** you retest a bug and the defect **still reproduces** → reopen the bug and add this
comment. Post it on the bug itself (not a new ticket — its fields are already set).

## Skeleton

```
Defect still reproduces on retest (<branch / main / prod>). Reopening.

Test cases: <link to the run where it reproduced>
Environment:
 - api: <URL / endpoint, if any>
 - ui: <URL, if any>

Steps to reproduce:
1. …
2. …

Actual result:
<what happens, where and when> + proof (response code, field values, log line)

Expected result:
<how it should behave, per the requirements>
```

## Rules

- It mirrors the bug report body (`templates/BUG_REPORT.md`) as a comment; don't restate the
  ticket meta (priority, team, …) — it's already on the ticket.
- Include a link to the **run** where it reproduced, and the stage.
- Attach **fresh** evidence from the retest (screenshot / video / log).
- On reopen, set the assignee to the ticket's developer (not "unassigned" — unlike a new bug).
