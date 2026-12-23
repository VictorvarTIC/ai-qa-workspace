# AI QA Workspace

A starter template for using Claude Code as a QA assistant: team rules, reusable skills, templates and a searchable archive of past tasks, all kept in Git.

> **Status: early template.** A generic, tool-agnostic scaffold for running QA with an AI
> assistant. All examples are fictional and all project/service details are placeholders —
> swap in your own. Adapt the tracker / test-management steps to the tools your team uses.

## What's inside

| Path | Purpose |
|---|---|
| `CLAUDE.md` | Rules the assistant follows in every session |
| `.claude/skills/` | Reusable skills (see below) |
| `templates/` | Blank templates and guides for the whole task flow — see [`templates/README.md`](templates/README.md) |
| `projects/` | One folder per project, one sub-folder per ticket — see [`projects/README.md`](projects/README.md) |
| `tools/archive_search.py` | Search summaries of previously tested tasks |
| `tests/` | Unit tests for the tools |
| `docs/INTEGRATIONS.md` | Connect a task tracker and test management system over MCP |
| `examples/playwright-typescript/` | Reference UI test: page object + data-driven cases |
| `LESSONS.md` | Shared "how to work" lessons |
| `.env.example` | Template for optional integration settings (copy to `.env`) |
| `.mcp.json.example` | Template MCP server config (copy to `.mcp.json`) |

## Repository layout

```
ai-qa-workspace/
├── CLAUDE.md                  rules for the assistant
├── LESSONS.md                 how-to-work lessons
├── .env.example               optional integration settings
├── .mcp.json.example          optional MCP servers
├── .claude/skills/            one folder per skill
├── templates/                 blank templates + step-by-step guides
├── projects/
│   ├── _registry.json         prefix → project mapping
│   ├── _TEMPLATE/             copy to start a new project
│   └── demo-payments/         worked fictional example
│       ├── OVERVIEW.md  domain_model.md  critical_paths.md  ...
│       └── tasks/<TICKET>/summary.md
├── tools/archive_search.py    search past task summaries
├── scripts/                   maintenance + session hook examples
├── tests/                     unit tests
├── docs/INTEGRATIONS.md       MCP integration guide
└── examples/playwright-typescript/
```

## Skills

| Skill | What it does |
|---|---|
| `task-intake` | Identify the project and gather a ticket's full context |
| `test-cases` | Turn a ticket into structured test cases |
| `test-plan` | Build a staged test plan with estimates |
| `bug-report` | Turn notes or logs into a bug report |
| `task-archive` | Search summaries of past tasks for risks and pitfalls |
| `release-review` | Review a release for risk before it ships |
| `retro` | Run a post-mortem and record the lessons |

## How it works

```
ticket -> search similar past tasks -> test cases -> test run -> bug reports -> summary
                    ^                                                              |
                    +---------------------- task archive <-------------------------+
```

Each finished task leaves a short `summary.md`. The next time a similar ticket appears, the assistant finds it and reuses the known risks.

## Quick start

Requires Python 3.11+ and [Claude Code](https://docs.claude.com/en/docs/claude-code/overview). The tools use only the standard library.

1. Clone the repository and open the folder in Claude Code.
2. Paste a ticket and ask: "Write test cases for this ticket".
3. Search the archive:

   ```bash
   python tools/archive_search.py deposit limit
   ```

   Show the top matches with a snippet:

   ```bash
   python tools/archive_search.py --limit 3 refund rounding
   ```

4. Run the tests:

   ```bash
   python -m unittest discover -s tests
   ```

## Principles

- **Read-only by default.** The assistant only suggests `SELECT` queries.
- **No secrets in Git.** Credentials belong in a password manager.
- **Human in the loop.** A person reviews test cases and bug reports before they are filed.
- **Ask, don't guess.** Ambiguous requirements become questions, not assumptions.

## Roadmap

- [x] Release risk review skill
- [x] Playwright + TypeScript example
- [x] MCP integration guide for a task tracker and a test management system (`docs/INTEGRATIONS.md`)
- [ ] Worked MCP server examples wired into a session
- [ ] CI workflow that runs the archive tests on every push
