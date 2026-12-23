# Task intake (steps 1–2)

The first two steps on any ticket: work out which service it touches, and gather the full
context before doing anything. The rest of the flow is in `templates/WORKFLOW.md`.

## 1. Identify the project / service

- Map the ticket to a project by its key prefix, or by a "service" field on the ticket.
- Read that project's context under `projects/<PROJECT>/` (overview, domain model,
  conventions, critical paths) before starting.

## 2. Gather the task (without asking the user things you can find)

1. Read the ticket: description, acceptance criteria, sub-tasks, linked tickets, comments.
2. Read any linked spec or design doc.
3. Read the diff of the linked merge request(s).
4. Search the archive for similar past tasks: `python tools/archive_search.py <keywords>`.

Then give a **summary: what it is / what changes / risks.** Mark each statement as
✅ verified, 🔶 assumption or ❓ unknown (see `CLAUDE.md`).
