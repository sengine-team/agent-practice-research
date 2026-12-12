"""Unit tests for scripts/check_links.py."""

from __future__ import annotations

import io
import json
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

from scripts import check_links


class SlugAndAnchorTests(unittest.TestCase):
    """Tests for heading slugification and anchor extraction."""

    def test_slugify_strips_inline_markup_and_punctuation(self) -> None:
        self.assertEqual(
            check_links.slugify_heading("Add a `new` [archive](x.md) in 4 steps!"),
            "add-a-new-archive-in-4-steps",
        )

    def test_extract_anchors_handles_duplicates_html_custom_and_fences(self) -> None:
        doc = "\n".join(
            [
                "# Intro",
                "## Repeat",
                "## Repeat",
                "### Custom Heading {#custom-id}",
                '<a id="s7.5"></a>',
                '<a name="legacy-anchor"></a>',
                "```markdown",
                "## Ignored Inside Backticks",
                '<a id="ignored-id"></a>',
                "```",
                "~~~",
                "## Ignored Inside Tildes",
                "~~~",
            ]
        )
        anchors = check_links.extract_anchors(doc)
        self.assertIn("intro", anchors)
        self.assertIn("repeat", anchors)
        self.assertIn("repeat-1", anchors)
        self.assertIn("custom-id", anchors)
        self.assertIn("custom-heading", anchors)
        self.assertIn("s7.5", anchors)
        self.assertIn("legacy-anchor", anchors)
        self.assertNotIn("ignored-inside-backticks", anchors)
        self.assertNotIn("ignored-id", anchors)
        self.assertNotIn("ignored-inside-tildes", anchors)


class LinkVerificationTests(unittest.TestCase):
    """End-to-end tests for relative file and anchor verification."""

    def test_valid_cross_file_links_and_anchors_pass(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            docs_dir = root / "docs"
            docs_dir.mkdir()
            (root / "target doc.md").write_text(
                '# Overview\n\n<a id="s1.2"></a>\n## Section Two\n',
                encoding="utf-8",
            )
            (root / "data.tsv").write_text("a\tb\n", encoding="utf-8")
            (docs_dir / "guide.md").write_text(
                "\n".join(
                    [
                        "# Guide",
                        "See [overview](../target%20doc.md#overview).",
                        'See [section](../target%20doc.md#s1.2 "Title").',
                        "See [angle](<../target doc.md#section-two>).",
                        "See [self](#guide) and [data](../data.tsv).",
                        "See [ext](https://example.invalid/missing) and [mail](mailto:a@b.invalid).",
                        "Inline code `[fake](missing.md#nope)` is ignored.",
                        "```md",
                        "[fenced](also-missing.md#nope)",
                        "```",
                        "[ref-link]: ../target%20doc.md#section-two",
                    ]
                ),
                encoding="utf-8",
            )

            report = check_links.verify_markdown_links(root=root)
            self.assertEqual(report.files_checked, 2)
            self.assertEqual(report.issues, ())
            self.assertEqual(report.links_checked, 6)
            self.assertEqual(report.anchors_checked, 5)

    def test_broken_files_and_anchors_are_reported(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "target.md").write_text("# Real Heading\n", encoding="utf-8")
            (root / "index.md").write_text(
                "\n".join(
                    [
                        "[bad file](nope.md)",
                        "[bad anchor](target.md#missing-section)",
                        "[empty anchor](target.md#)",
                        "[bad self](#not-here)",
                    ]
                ),
                encoding="utf-8",
            )

            report = check_links.verify_markdown_links(root=root)
            reasons = [(issue.line, issue.reason) for issue in report.issues]
            self.assertEqual(
                reasons,
                [
                    (1, "missing target file"),
                    (2, "missing anchor #missing-section"),
                    (3, "empty anchor"),
                    (4, "missing anchor #not-here"),
                ],
            )

    def test_cli_json_and_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "ok.md").write_text("# Top\n\n[self](#top)\n", encoding="utf-8")

            stdout_ok = io.StringIO()
            with redirect_stdout(stdout_ok):
                code_ok = check_links.main(["--root", str(root), "--json"])
            self.assertEqual(code_ok, 0)
            payload_ok = json.loads(stdout_ok.getvalue())
            self.assertEqual(payload_ok["issues"], [])
            self.assertEqual(payload_ok["links_checked"], 1)

            (root / "broken.md").write_text("[miss](absent.md)\n", encoding="utf-8")
            stderr_bad = io.StringIO()
            with redirect_stderr(stderr_bad):
                code_bad = check_links.main(["--root", str(root)])
            self.assertEqual(code_bad, 1)
            self.assertIn(
                "broken.md:1: missing target file: absent.md", stderr_bad.getvalue()
            )

    def test_excludes_and_symlinks_are_handled(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            skip_dir = root / "ignored_dir"
            skip_dir.mkdir()
            (skip_dir / "bad.md").write_text("[bad](missing.md)\n", encoding="utf-8")
            real_doc = root / "real.md"
            real_doc.write_text("# Real\n\n[self](#real)\n", encoding="utf-8")
            (root / "alias.md").symlink_to(real_doc)

            report = check_links.verify_markdown_links(
                root=root,
                excludes=check_links.DEFAULT_EXCLUDES | frozenset({"ignored_dir"}),
            )
            self.assertEqual(report.files_checked, 1)
            self.assertEqual(report.issues, ())


if __name__ == "__main__":
    unittest.main()
