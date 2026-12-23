# Lessons learned

A shared log of **how to work** lessons — tooling pitfalls, process misses, and what worked.
Separate from `templates/RISK_PATTERNS.md` (product defects) and `summary.md` (task knowledge).

Add one line per lesson, newest first, each as **symptom → cause → the right way**, with a
proof link where there is one. Update an existing entry instead of duplicating it. The `retro`
skill maintains this file.

## Format

```
- <symptom> → <cause> → <the right way>. (<proof: commit / file:line / ticket>)
```

## Lessons

- _(example)_ Archive search returned nothing for a known task → searched the ticket key, but
  summaries key on words not ids → search by feature words (`deposit limit`), not the key.
