# Anti-patterns — what not to do

A scannable "don't → do" list. It doesn't replace the rules, it collects them in one place.
Before a hard task, read this plus `LESSONS.md`. Add a new anti-pattern here as you find them.

## Reliability / grounding

- ❌ State behavior from memory without proof → ✅ tie it to a source read this session (code `file:line`, spec, live response, a DB row, a log line).
- ❌ Treat an analogy from another service/ticket as fact → ✅ 🔶 until re-checked here.
- ❌ "Works / green / it's a bug" without a real run → ✅ verify first, with proof.
- ❌ Recall field names / ids / endpoints from memory → ✅ check them against the source.

## Writes / irreversible actions

- ❌ Any write to the tracker / TMS without review → ✅ review first, then the user's go-ahead.
- ❌ An irreversible DB or environment action without a confirmation card → ✅ card (what / where / scope / risks / rollback) + an explicit "yes"; a delete needs a second confirmation.
- ❌ Write to a shared / main / prod database on your own initiative → ✅ only the task's own branch database; shared only on explicit request, prod never.
- ❌ Route around a hook/guard that blocked you → ✅ say what was blocked and why; the user does it if truly needed.
- ❌ Move a ticket status on your own initiative → ✅ only on the user's explicit request.
- ❌ Change the Original Estimate → ✅ it's set once; growth goes in the log; worklog is separate.

## Tracker comments

- ❌ Slang or unexplained jargon → ✅ neutral, plain language a non-engineer can read.
- ❌ Duplicate a stage comment with a new one → ✅ edit the existing one.
- ❌ Preview a bug/plan as a link or tool output → ✅ as a code block inline in chat.
- ❌ List test cases as prose → ✅ as a table.
- ❌ Bug assignee set to a person for a new bug → ✅ "unassigned" on a new bug.

## Test cases

- ❌ Happy path only → ✅ negative + boundary for each field/rule.
- ❌ Merge two behaviors into one case → ✅ one case per behavior.
- ❌ Local paths (repo, tooling) in the case text → ✅ real environment / data references.
- ❌ An API case without a body/header → ✅ method + path + header + JSON body; negative = one changed field.
- ❌ Upload cases/results to the TMS without reaching the reference bar and review → ✅ reference quality + issue link + expected result, after a go-ahead.

## Secrets / personal data

- ❌ Print secret values (tokens, basic/bearer, card numbers) or personal data → ✅ mask them; values only pass through tools.

## Process / context

- ❌ Spawn a duplicate parallel artifact over an existing one → ✅ update the existing source.
- ❌ Report "done" without proof and without a post-mortem on a significant task → ✅ proof + a short retro.
- ❌ Write a task summary at an intermediate stage → ✅ summary only when the user says the work is finished.
