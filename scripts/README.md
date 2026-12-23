# scripts/

Maintenance scripts and Claude Code hook handlers.

A **hook** lets a script run at a point in a session (for example at startup) and feed its
output back to the assistant. See the Claude Code hooks docs. To wire the example below, add it
to `.claude/settings.json`:

```json
{
  "hooks": {
    "SessionStart": [
      { "hooks": [ { "type": "command", "command": "python scripts/check_env.py" } ] }
    ]
  }
}
```

| Script | Purpose |
|---|---|
| `check_env.py` | At session start, check whether `.env` exists and hint at setup |

Keep hook scripts fast, side-effect-free (reading, not writing), and dependency-free.
