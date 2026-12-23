import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))

from archive_search import search, snippet


class ArchiveSearchTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.add("T-1", "# T-1: Deposit limit\nMinimum amount")
        self.add("T-2", "# T-2: Deposit page\nNew layout")

    def add(self, ticket, text):
        folder = self.root / "projects" / "demo" / "tasks" / ticket
        folder.mkdir(parents=True)
        (folder / "summary.md").write_text(text, encoding="utf-8")

    def titles(self, *keywords):
        return [title for _, _, title in search(list(keywords), self.root)]

    def test_best_match_comes_first(self):
        self.assertEqual(
            self.titles("deposit", "limit"), ["T-1: Deposit limit", "T-2: Deposit page"]
        )

    def test_search_ignores_case(self):
        self.assertEqual(self.titles("LAYOUT"), ["T-2: Deposit page"])

    def test_no_match(self):
        self.assertEqual(self.titles("refund"), [])

    def test_blank_keywords_match_nothing(self):
        self.assertEqual(self.titles("", " "), [])

    def test_snippet_returns_matching_line(self):
        path = self.root / "projects" / "demo" / "tasks" / "T-1" / "summary.md"
        self.assertEqual(snippet(path, ["minimum"]), "Minimum amount")

    def test_snippet_skips_headings(self):
        path = self.root / "projects" / "demo" / "tasks" / "T-1" / "summary.md"
        # "deposit" only appears in the heading, so no body line matches.
        self.assertEqual(snippet(path, ["deposit"]), "")

    def test_snippet_no_match_is_empty(self):
        path = self.root / "projects" / "demo" / "tasks" / "T-1" / "summary.md"
        self.assertEqual(snippet(path, ["refund"]), "")


if __name__ == "__main__":
    unittest.main()
