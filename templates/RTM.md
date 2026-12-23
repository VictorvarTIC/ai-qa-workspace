# Requirements Traceability Matrix (RTM)

How to build a requirements → tests matrix, so you can see which requirement each test covers
and how much is automated. Any write goes to review first.

## Shape

A tree of requirements (modules → groups → leaf requirements), with tests linked to the
**leaves**. Coverage aggregates upward to the groups and modules automatically.

```
Module
  Group
    Requirement (leaf)  ── linked test(s)
```

## Building it

1. **Design the tree** of requirements — phrased as requirements (a capability + object +
   condition), not technical shortcuts. Agree it with the user.
2. **Create the nodes** top-down, capturing each parent's id for its children.
3. **Names + descriptions** human-readable: name = capability + object + condition;
   description = what the requirement guarantees and what you check (1–3 sentences).
4. **Map requirement → test(s)** (by component / by an automation run — which test covers which
   requirement). Record whether each is automated or manual.
5. **Link tests to leaves only** (not to group/module nodes).
6. **Check** coverage % and automation % per node and overall.

## Notes

- Record the automated/manual flag explicitly — don't assume the matrix reads it from the TMS.
- Re-linking the same test to a requirement is usually not an upsert; to change the flag,
  unlink then relink.
- Coverage on intermediate nodes is computed from children — don't hang tests on them.
