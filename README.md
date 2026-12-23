# AI QA Workspace

![Tests](https://github.com/victor-vartic/ai-qa-workspace/actions/workflows/tests.yml/badge.svg)

A template for running real QA work with an AI coding assistant ([Claude Code](https://docs.claude.com/en/docs/claude-code/overview))
as a disciplined teammate — not a chatbot that guesses. It packages the rules, skills,
templates and a searchable task archive that make an AI assistant **grounded, safe and
cumulative** across sessions, all kept in Git.

> **What it demonstrates.** How to drive an AI assistant so it cites its sources instead of
> hallucinating, asks before anything irreversible, and gets sharper over time by writing down
> what it learns. The design rationale is in [`docs/DESIGN.md`](docs/DESIGN.md).

> **Status: template.** Generic and tool-agnostic. Every project, service and ticket here is
> fictional — swap in your own, and adapt the tracker / test-management steps to your tools.

## The problem it solves

An AI assistant will state a made-up fact as confidently as a real one, happily run a
destructive query, and forget everything between sessions. For QA that's three different ways to
ship a bug. This workspace answers each with a concrete mechanism:

| Risk | Mechanism |
|---|---|
| **Hallucinated facts** | Every claim is labelled ✅ verified (with a cited source) / 🔶 assumption / ❓ unknown — and the three are never mixed. |
| **Irreversible actions** | Read-only by default; every write is reviewed first; irreversible actions need a what/where/scope/risks/rollback card and an explicit "yes". |
| **Lost knowledge** | Each finished task leaves a `summary.md`; the next similar task finds it and reuses the known risks. |

Full reasoning: [`docs/DESIGN.md`](docs/DESIGN.md).

## How it works

```text
 ticket ─► search similar past tasks ─► test cases ─► test run ─► bug reports ─► summary
             ▲                                                                      │
             └──────────────────────────  task archive  ◄──────────────────────────┘
```

Each task flows through templated steps (intake → cases → plan → run → report → summary), and
each finished task feeds the archive the next task reads from. The habits that keep it honest
live in [`CLAUDE.md`](CLAUDE.md), loaded into every session.

## What's inside

| Path | Purpose |
|---|---|
| [`CLAUDE.md`](CLAUDE.md) | The assistant's operating manual — rules it follows every session |
| [`docs/DESIGN.md`](docs/DESIGN.md) | Why it's built this way (the design notes) |
| [`.claude/skills/`](.claude/skills/) | Reusable skills (see below) |
| [`templates/`](templates/README.md) | Blank templates + step-by-step guides for the whole flow |
| [`projects/`](projects/README.md) | One folder per project, one sub-folder per ticket |
| [`projects/demo-payments/`](projects/demo-payments/) | A worked, fictional example project |
| [`tools/archive_search.py`](tools/archive_search.py) | Search summaries of past tasks (stdlib only, unit-tested) |
| [`examples/playwright-typescript/`](examples/playwright-typescript/) | A runnable UI-test reference: page object + data-driven cases |
| [`docs/INTEGRATIONS.md`](docs/INTEGRATIONS.md) | Connect a tracker and a TMS over MCP |
| [`LESSONS.md`](LESSONS.md) · [`templates/RISK_PATTERNS.md`](templates/RISK_PATTERNS.md) · [`templates/ANTIPATTERNS.md`](templates/ANTIPATTERNS.md) | The self-learning memory |

## Skills

Small, invokable playbooks the assistant follows for a recurring task.

| Skill | What it does |
|---|---|
| `task-intake` | Identify the project and gather a ticket's full context |
| `test-cases` | Turn a ticket into structured functional / boundary / negative / security cases |
| `test-plan` | Build a staged test plan (branch → main → prod) with estimates |
| `bug-report` | Turn notes or logs into a clean, one-defect bug report |
| `task-archive` | Search past tasks for how a feature works and its known pitfalls |
| `release-review` | Rank a release's changes by risk before it ships |
| `retro` | Run a post-mortem and record the lessons |

## Quick start

Everything runs on a clean checkout. The Python tools need only the standard library (3.11+);
the Playwright example is self-contained.

```bash
# 1. Search the task archive
python tools/archive_search.py deposit limit
python tools/archive_search.py --limit 3 refund rounding

# 2. Run the tool's unit tests
python -m unittest discover -s tests

# 3. Run the UI-test example (starts its own local mock — no backend needed)
cd examples/playwright-typescript
npm install && npx playwright install chromium
npm test
```

Then open the folder in Claude Code, paste a ticket, and ask: *"Write test cases for this
ticket."* The assistant reads [`CLAUDE.md`](CLAUDE.md), searches the archive, and drafts cases
to the templates — flagging anything it can't verify instead of inventing it.

## Principles

- **Ground every claim.** ✅ verified / 🔶 assumption / ❓ unknown — never blurred.
- **Read-only by default.** Only `SELECT` runs without asking; every write is reviewed first.
- **Human in the loop.** A person reviews each test case, bug and tracker write before it lands.
- **Ask, don't guess.** Ambiguity becomes a question, not an assumption.
- **No secrets in Git.** Credentials live in a password manager; `.env` and `.mcp.json` are ignored.
- **Learn once.** A pitfall found becomes a risk pattern or a lesson, so it isn't re-learned.

## Roadmap

- [x] Release risk-review skill
- [x] Runnable Playwright + TypeScript example (local mock, tests and `tsc` pass)
- [x] MCP integration guide for a tracker and a TMS
- [ ] Worked MCP server examples wired into a session
- [x] CI workflow running the Python and Playwright tests on every push to `main`
