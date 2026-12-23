# projects/

One folder per project, one sub-folder per ticket. Context lives at the top of each project
folder; per-ticket work lives under `tasks/`.

```
projects/
  _registry.json          prefix → project mapping (git URL, TMS feature, db profile)
  _TEMPLATE/              copy this to start a new project
    OVERVIEW.md           what the service is, where it runs, how to reach it
    domain_model.md       the main entities and how they relate
    conventions.md        naming, environments, test-data rules
    critical_paths.md     the flows that must never break
    api/routes.md         endpoints, auth, request/response notes
    db/schema_overview.md the tables QA checks, and what the columns mean
    tasks/                per-ticket work (see below)
  demo-payments/          a worked, fictional example project
    ...
    tasks/
      DEMO-1/summary.md   one finished task = one summary
```

## Per-ticket folder

```
tasks/<TICKET>/
  summary.md        the context summary (template: templates/TASK_SUMMARY.md) — the one file
                    worth keeping; the archive search reads these
  test-cases.md     draft cases (template: templates/TEST_CASES.md)   [optional, local]
  sql/              queries for this task                             [optional, local]
  notes.md          scratch notes, run logs                          [optional, local]
```

Only `summary.md` is meant to be committed; the rest is a local working folder (add the others
to `.gitignore` if you prefer to keep them out of Git).

## Adding a project

1. Copy `_TEMPLATE/` to `projects/<name>/`.
2. Add an entry to `_registry.json`.
3. Fill in the context files from the code and docs.
