---
name: retro
description: Run a short post-mortem after a significant task and record the lessons. Use on "/retro", "wrap up the task", "what could be better", or after filing a bug, signing off a task, or a non-trivial investigation.
---

# Retro

1. Use `templates/POST_MORTEM.md`.
2. Walk through: what went well, where it went wrong (symptom → cause), what to improve.
3. Turn each durable "how to work" lesson into a one-line entry in `LESSONS.md`
   (symptom → cause → the right way), with a proof link. Update an existing entry rather than
   duplicating it.
4. A product-defect pattern goes to `templates/RISK_PATTERNS.md` (signature → how to check →
   example).
5. Propose skill/instruction edits that would prevent the bad cases; apply them after a
   go-ahead.
