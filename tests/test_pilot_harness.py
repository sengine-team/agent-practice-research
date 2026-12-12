"""Unit tests for scripts/pilot_harness.py."""

from __future__ import annotations

import io
import json
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

from scripts import pilot_harness


class ScaffoldAndBlindTests(unittest.TestCase):
    """Tests for deterministic blinded A/B/C scaffolding and artifact sanitization."""

    def test_scaffold_is_deterministic_and_hides_conditions_from_judge_files(
        self,
    ) -> None:
        config = pilot_harness.PilotConfig(
            experiment="prose-ablation",
            conditions=("A", "B", "C"),
            tasks=("task-1",),
            replicates=3,
            seed=123,
            min_margin=2.0,
        )
        with tempfile.TemporaryDirectory() as tmp:
            dir_one = Path(tmp) / "run1"
            dir_two = Path(tmp) / "run2"
            manifest_one = pilot_harness.scaffold_pilot(dir_one, config)
            manifest_two = pilot_harness.scaffold_pilot(dir_two, config)

            self.assertEqual(manifest_one, manifest_two)
            self.assertEqual(len(manifest_one.entries), 9)
            self.assertEqual(
                (dir_one / "manifest.json").read_text(encoding="utf-8"),
                (dir_two / "manifest.json").read_text(encoding="utf-8"),
            )

            queue_text = (dir_one / "blinded_queue.json").read_text(encoding="utf-8")
            template_text = (dir_one / "scores.template.json").read_text(
                encoding="utf-8"
            )
            self.assertNotIn('"condition"', queue_text)
            self.assertNotIn('"replicate"', queue_text)
            self.assertNotIn('"condition"', template_text)

            with self.assertRaises(FileExistsError):
                pilot_harness.scaffold_pilot(dir_one, config)

            pilot_harness.scaffold_pilot(dir_one, config, force=True)

    def test_sanitize_artifact_redacts_shas_refs_headers_and_custom_tokens(
        self,
    ) -> None:
        raw = "\n".join(
            [
                "commit 1234567890abcdef1234567890abcdef12345678",
                "Author: Example User <user@example.invalid>",
                "Branch: dispatch/d-20261212-1104-436e refs/heads/condition-A",
                "Notes: condition_B used full-skills-pack",
            ]
        )
        cleaned, count = pilot_harness.sanitize_artifact_text(
            raw, extra_tokens=("full-skills-pack",)
        )
        self.assertGreaterEqual(count, 5)
        self.assertNotIn("1234567890abcdef", cleaned)
        self.assertNotIn("Example User", cleaned)
        self.assertNotIn("dispatch/d-20261212-1104-436e", cleaned)
        self.assertNotIn("condition-A", cleaned)
        self.assertNotIn("condition_B", cleaned)
        self.assertNotIn("full-skills-pack", cleaned)


class AggregationAndCliTests(unittest.TestCase):
    """Tests for unblinding, prune-rule verdicts, validation, and CLI flows."""

    def test_cli_init_blind_and_score_end_to_end(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            pilot_dir = Path(tmp) / "pilot"
            init_out = io.StringIO()
            with redirect_stdout(init_out):
                code = pilot_harness.main(
                    [
                        "init",
                        "--out",
                        str(pilot_dir),
                        "--experiment",
                        "abc-eval",
                        "--conditions",
                        "A,B,C",
                        "--replicates",
                        "3",
                        "--seed",
                        "7",
                        "--min-margin",
                        "2.0",
                    ]
                )
            self.assertEqual(code, 0)
            self.assertIn("9 blinded submissions", init_out.getvalue())

            manifest = pilot_harness.load_manifest(pilot_dir / "manifest.json")
            raw_diff = Path(tmp) / "raw.diff"
            raw_diff.write_text(
                "commit abcdef1234\nBranch: dispatch/test-branch\n+clean change\n",
                encoding="utf-8",
            )
            first_sub = manifest.entries[0].submission_id
            blind_out = io.StringIO()
            with redirect_stdout(blind_out):
                code = pilot_harness.main(
                    [
                        "blind",
                        "--manifest",
                        str(pilot_dir / "manifest.json"),
                        "--submission",
                        first_sub,
                        "--input",
                        str(raw_diff),
                    ]
                )
            self.assertEqual(code, 0)
            blinded_text = (
                pilot_dir / "artifacts" / first_sub / "artifact.txt"
            ).read_text(encoding="utf-8")
            self.assertIn("[REDACTED_SHA]", blinded_text)
            self.assertIn("+clean change", blinded_text)

            score_map = {
                "A": [8.0, 9.0, 10.0],
                "B": [8.0, 8.5, 9.0],
                "C": [5.0, 6.0, 7.0],
            }
            filled = []
            for entry in manifest.entries:
                score_val = score_map[entry.condition][entry.replicate - 1]
                filled.append(
                    {
                        "submission_id": entry.submission_id,
                        "score": score_val,
                        "probe_passed": entry.condition != "C" or entry.replicate > 1,
                        "notes": "",
                    }
                )
            scores_path = pilot_dir / "scores.json"
            scores_path.write_text(
                json.dumps({"experiment": "abc-eval", "scores": filled}),
                encoding="utf-8",
            )

            json_out = io.StringIO()
            with redirect_stdout(json_out):
                code = pilot_harness.main(
                    [
                        "score",
                        "--manifest",
                        str(pilot_dir / "manifest.json"),
                        "--scores",
                        str(scores_path),
                        "--format",
                        "json",
                    ]
                )
            self.assertEqual(code, 0)
            payload = json.loads(json_out.getvalue())
            by_pair = {
                (item["candidate"], item["baseline"]): item
                for item in payload["comparisons"]
            }
            self.assertEqual(by_pair[("A", "B")]["margin"], 0.5)
            self.assertEqual(by_pair[("A", "B")]["verdict"], "prune")
            self.assertEqual(by_pair[("A", "C")]["margin"], 3.0)
            self.assertEqual(by_pair[("A", "C")]["verdict"], "keep")
            self.assertEqual(by_pair[("B", "C")]["margin"], 2.5)
            self.assertEqual(by_pair[("B", "C")]["verdict"], "keep")

            md_path = pilot_dir / "scorecard.md"
            md_out = io.StringIO()
            with redirect_stdout(md_out):
                code = pilot_harness.main(
                    [
                        "score",
                        "--manifest",
                        str(pilot_dir / "manifest.json"),
                        "--scores",
                        str(scores_path),
                        "--format",
                        "markdown",
                        "--out",
                        str(md_path),
                    ]
                )
            self.assertEqual(code, 0)
            self.assertIn("| A vs B | 9 | 8.5 | +0.5 | prune |", md_out.getvalue())
            self.assertEqual(md_path.read_text(encoding="utf-8"), md_out.getvalue())

    def test_incomplete_or_malformed_scores_fail_loudly(self) -> None:
        config = pilot_harness.PilotConfig(
            experiment="validation",
            conditions=("A", "B"),
            tasks=("task-1",),
            replicates=1,
            seed=1,
            min_margin=1.0,
        )
        with tempfile.TemporaryDirectory() as tmp:
            pilot_dir = Path(tmp) / "pilot"
            manifest = pilot_harness.scaffold_pilot(pilot_dir, config)
            incomplete_path = pilot_dir / "bad_scores.json"
            incomplete_path.write_text(
                json.dumps(
                    {
                        "scores": [
                            {
                                "submission_id": manifest.entries[0].submission_id,
                                "score": 5.0,
                                "probe_passed": True,
                            }
                        ]
                    }
                ),
                encoding="utf-8",
            )
            err_buf = io.StringIO()
            with redirect_stderr(err_buf):
                code = pilot_harness.main(
                    [
                        "score",
                        "--manifest",
                        str(pilot_dir / "manifest.json"),
                        "--scores",
                        str(incomplete_path),
                    ]
                )
            self.assertEqual(code, 1)
            self.assertIn("missing scores", err_buf.getvalue())

            bool_score_path = pilot_dir / "bool_score.json"
            bool_score_path.write_text(
                json.dumps(
                    {
                        "scores": [
                            {
                                "submission_id": entry.submission_id,
                                "score": True,
                                "probe_passed": True,
                            }
                            for entry in manifest.entries
                        ]
                    }
                ),
                encoding="utf-8",
            )
            with self.assertRaises(ValueError):
                pilot_harness.load_scores(bool_score_path)


if __name__ == "__main__":
    unittest.main()
