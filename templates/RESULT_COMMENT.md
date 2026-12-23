# Test result comment (on the tested ticket)

Post one comment per stage (branch / main / prod) on the **tested ticket**, not on the QA
sub-task (the plan lives there). Keep it short and readable for non-engineers.

## Skeleton

```
Testing on <branch / main / production>:
Test cases: <link to the run in your test management system>

| # | Test case | Result |
|---|---|---|
| <id/link> | <exact case name from the TMS> | PASS |
| <id/link> | <exact case name> | FAIL <bug-key> |
| <id/link> | <exact case name> | SKIPPED: <reason> |

Checked:
- <area 1: what was covered, in plain words>
- <area 2>
- Of N cases: X passed, Y failed, Z skipped.

Bugs found:
- <bug-key> — <defect in plain words>.

Retest:
- <bug-key> — <what was rechecked and the outcome>.

Result:
- <release readiness / what blocks it>
```

## Rules

- **Case name = the exact name from the test management system**, copied verbatim (no paraphrasing or shortening). Pull cases from **this ticket's group** in the run, not the whole run.
- **Results:** PASS / FAIL / PARTIAL / SKIPPED. A SKIPPED case **must** carry a reason inline.
- A FAIL carries the **bug key** in the Result column; the detail goes in the Bugs block.
- **No timings** here (time belongs in the plan and the worklog) and **no environment URLs**.
- Drop empty blocks (no retest → no Retest block).
- Whether a defect blocks the release is the **user's call** — ask, don't assume.
- Neutral, plain language; no slang, no unexplained jargon. Keep the Result to 1–2 bullets.
- After posting, check the rendered comment: the table is intact and nothing shows raw markup.
