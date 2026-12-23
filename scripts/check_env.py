"""Session-start check: is the workspace set up? Prints a short hint, never fails the session.

Wire it as a SessionStart hook (see scripts/README.md). It only reads — it writes nothing and
prints no secret values.
"""

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main() -> int:
    env = ROOT / ".env"
    if not env.exists():
        print(
            "No .env yet — this is fine; integrations are optional. "
            "To enable a tracker / TMS / DB, copy .env.example to .env and fill it in."
        )
    return 0  # never block the session


if __name__ == "__main__":
    sys.exit(main())
