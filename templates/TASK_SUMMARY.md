# Task summary (summary.md)

A useful report for **project context** — not a test log. Written to
`projects/<PROJECT>/tasks/<TICKET>/summary.md` when the work on the task is finished (extend
the same file on reopen). The goal: a month later, you or a colleague understand in a minute
**what the feature is, how it works, and where the pitfalls are** — without reading the ticket
or the code.

Write the mechanics concretely (flow / components / options / tables), with links to the
source. Keep the QA part short (what was covered + the outcome); run detail lives in the
tracker/TMS.

## Template

The `---` header is optional metadata for the archive (searched by `tools/archive_search.py`).
Use empty lists where unknown — don't invent.

```markdown
---
ticket: <TICKET>
project: <project folder>
title: <short title>
services: [<services / repos touched>]
endpoints: [<endpoints / commands>]
tags: [<3–7 search words>]
related: [<related tickets>]
status: <branch / main / released / closed>
date: <YYYY-MM-DD>
---

# <TICKET> — <short title>

## What changed
1–2 sentences: the business problem it solves and what was delivered.

## How it works
The mechanics, concretely:
- flow (what happens, on which event/trigger);
- key components, options (name, default), commands;
- DB tables/fields the task touches;
- boundaries / conditions (edge cases, what's included or excluded).

## What was tested
Briefly: what was covered, on which environments, the outcome. Link to the cases/run.

## Bugs found
- <bug-key> — <defect>.

## Risks and pitfalls
What's non-obvious and matters for the next test: dependencies, expected "quirks" (not bugs),
required preconditions, environment limits.

## Related
Parent / sub-tasks, dependent tickets, specs, relevant notes.
```

> One ticket = one `summary.md`: on reopen, extend the same file (and update `status` and
> `date`). **No secrets, tokens, card numbers or personal data** — this file is shared.
