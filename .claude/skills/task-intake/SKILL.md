---
name: task-intake
description: Identify which project a ticket belongs to and gather its full context before testing. Use at the start of a task, or when the user pastes a ticket and asks what it is.
---

# Task intake

1. Use `templates/TASK_INTAKE.md`.
2. Map the ticket to a project (by key prefix or a service field) and read that project's
   context under `projects/<PROJECT>/`.
3. Gather the task without asking for things you can find: description, acceptance criteria,
   linked tickets, comments, the linked merge-request diff, any spec.
4. Search the archive for similar past tasks: `python tools/archive_search.py <keywords>`.
5. Give a summary — **what it is / what changes / risks** — marking each statement
   ✅ verified, 🔶 assumption or ❓ unknown.
6. List open questions as questions, not assumptions.
