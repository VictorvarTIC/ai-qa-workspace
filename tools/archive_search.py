"""Search task summaries.

    python tools/archive_search.py <keywords>
    python tools/archive_search.py --limit 3 deposit limit
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def search(keywords: list[str], root: Path = ROOT) -> list[tuple[int, Path, str]]:
    """Return (score, path, title) for matching summaries, best match first.

    The score is the number of different keywords found in the summary.
    """
    words = {w.lower() for w in keywords if w.strip()}
    results = []
    for path in sorted(root.glob("projects/*/tasks/*/summary.md")):
        text = path.read_text(encoding="utf-8")
        score = sum(word in text.lower() for word in words)
        if score:
            heading = re.search(r"^# (.+)$", text, re.MULTILINE)
            title = heading.group(1) if heading else path.parent.name
            results.append((score, path, title))
    return sorted(results, key=lambda r: -r[0])


def snippet(path: Path, keywords: list[str]) -> str:
    """First non-heading line that contains a keyword, trimmed. '' if none."""
    words = [w.lower() for w in keywords if w.strip()]
    for line in path.read_text(encoding="utf-8").splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("#"):
            continue
        low = stripped.lower()
        if any(word in low for word in words):
            return stripped[:120]
    return ""


def main() -> int:
    args = sys.argv[1:]
    limit = None
    if len(args) >= 2 and args[0] == "--limit":
        try:
            limit = int(args[1])
        except ValueError:
            print("--limit needs a number")
            return 2
        args = args[2:]
    keywords = args
    if not keywords:
        print(__doc__)
        return 2
    results = search(keywords)
    if not results:
        print("No similar tasks found.")
        return 1
    total = len(set(k.lower() for k in keywords if k.strip()))
    for score, path, title in results[:limit]:
        print(f"[{score}/{total}] {title}")
        print(f"      {path.relative_to(ROOT).as_posix()}")
        line = snippet(path, keywords)
        if line:
            print(f"      > {line}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
