# tools/

Small, standalone helper scripts. The ones shipped here use only the Python standard library.

| Tool | Purpose |
|---|---|
| `archive_search.py` | Search summaries of previously tested tasks |

## Adding a tool

Project-specific helpers (a read-only DB check, a tracker client, a TMS uploader) live here
too. Keep to the workspace principles:

- **Read-only by default** — a DB helper suggests/runs only `SELECT`.
- **No secrets in code** — read credentials from the environment (`.env`), never hard-code them.
- **Standard library first** — add a dependency only when it earns its place, and pin it.

A stub to copy:

```python
"""<what it does>: python tools/<name>.py <args>"""
import os
import sys


def main() -> int:
    # read settings from the environment, never hard-code secrets
    base_url = os.environ.get("TRACKER_BASE_URL", "")
    if not base_url:
        print("set TRACKER_BASE_URL in .env (see .env.example)")
        return 2
    # ... do the read-only work ...
    return 0


if __name__ == "__main__":
    sys.exit(main())
```
