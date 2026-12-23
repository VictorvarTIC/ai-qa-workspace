# Design notes: making an AI QA assistant reliable

This workspace is an opinionated answer to one question: **how do you let an AI assistant do
real QA work without it hallucinating facts, taking irreversible actions, or forgetting
everything between sessions?** The rules in [`../CLAUDE.md`](../CLAUDE.md) are the "what"; this
file is the "why". Four design decisions carry most of the weight.

## 1. Ground every claim, and label confidence

A language model will state a plausible-sounding fact with the same confidence whether it read
it or invented it. In testing, a confident wrong fact is worse than "I don't know" — it ships a
bug or wastes a run.

So the assistant is required to label every claim about behavior as one of three, and never mix
them:

- ✅ **verified** — checked this session against code, a spec, a live response, a DB row or a log
  line, with the source cited;
- 🔶 **assumption** — plausible but unchecked; must be verified before it's relied on;
- ❓ **unknown** — ask, don't guess.

The corollaries matter as much as the rule: an analogy from another service is a 🔶 hypothesis,
not a fact; "it works" is earned only by a real run with proof; field names and ids are checked
against the source, not recalled. This single habit removes most of the risk of an AI assistant
"being helpful" by making things up.

## 2. Reversibility is a first-class constraint

The assistant has, in principle, write access to a tracker, a wiki, a test-management system
and a database. The design assumption is that **the cheapest mistake is one that never
happened**, so irreversible actions are gated, not trusted to good behavior:

- Read-only by default — only `SELECT` runs without asking.
- Any write to the tracker / TMS / wiki goes to **review first**, and happens only after an
  explicit "yes".
- Before an irreversible action the assistant shows a card — **what / where / scope / risks /
  rollback** — with the scope *measured* first, not estimated.
- A delete needs a second, specific confirmation.
- The reversible option is always preferred: a new comment over a destructive edit, a status
  change over a delete, a branch database over a shared one.

This is deliberately stricter than "the model is usually careful." Careful-usually is exactly
the failure mode that produces a rare, expensive, irreversible mistake.

## 3. The workspace learns, so it doesn't re-learn

An assistant that starts every session from zero repeats every past mistake. The fix is to make
memory a file, not a hope. Four artifacts close the loop:

| File | Holds | Read by |
|---|---|---|
| `projects/*/tasks/*/summary.md` | how a tested feature works + its pitfalls | the next similar task, via `tools/archive_search.py` |
| `templates/RISK_PATTERNS.md` | product defect patterns (symptom → cause → check) | test design, release review |
| `LESSONS.md` | "how to work" lessons (tooling, process) | before a hard task |
| `templates/ANTIPATTERNS.md` | the don't → do list | before a hard task |

After a significant task a short retro routes each takeaway to the right file. Over time the
archive and the pattern library turn one person's experience into the team's default.

## 4. Templates encode judgment, not just format

Each step of the flow has a template, but the templates aren't blank forms — they carry the
quality bar. `TEST_CASE_RULES.md` turns "write good cases" into checkable rules (every step has
an observable expected result; a negative changes exactly one field; cover `0 / min−0.01 / min /
max / max+0.01` for any amount). `RISK_PATTERNS.md` is a library of the bugs that actually
recur in payment-like systems. This is what lets a general assistant produce specialist-grade
output: the expertise lives in the repo, versioned and reviewable, instead of in a prompt
retyped from memory each time.

## What this is and isn't

It's a **scaffold and a set of habits** for driving an AI assistant through QA work — generic,
tool-agnostic, with a worked fictional example (`projects/demo-payments/`) and a runnable
Playwright example. It is **not** a product, a framework to install, or a claim that the AI
tests unsupervised. A human reviews every case, every bug, and every write. The assistant's job
is to do the legwork fast and to be honest about what it doesn't know.
