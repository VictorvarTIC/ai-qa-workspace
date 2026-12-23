---
name: task-archive
description: Search summaries of previously tested tasks for how a feature works, its pitfalls and known risks. Use when the user asks "have we tested this", "similar tasks", "was there such a bug", or at intake of a new task.
---

# Task archive

1. Run the search over past task summaries:
   `python tools/archive_search.py <keywords>` (add `--limit N` for the top matches).
2. Open the best-matching `summary.md` files and read how the feature works, the pitfalls, and
   what was already checked.
3. Report what's relevant as **assumptions (🔶) until re-checked here** — a past summary
   describes what was true then, not necessarily now.
4. Carry the known risks into the current task's plan and cases.
