#!/usr/bin/env python3
"""Scaffold, blind, and score deterministic A/B/C ablation pilot evaluations."""

from __future__ import annotations

import argparse
import json
import math
import random
import re
import statistics
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import TYPE_CHECKING, Literal

if TYPE_CHECKING:
    from collections.abc import Sequence

Verdict = Literal["keep", "prune"]

_COMMIT_SHA_RE = re.compile(r"\bcommit\s+[0-9a-fA-F]{7,40}\b")
_REF_RE = re.compile(
    r"\b(?:refs/heads/[A-Za-z0-9._/-]+|dispatch/[A-Za-z0-9._/-]+|condition[-_][A-Za-z0-9._-]+)\b",
    re.IGNORECASE,
)
_HEADER_RE = re.compile(r"^(?:Author|AuthorDate|Commit|CommitDate):.*$", re.MULTILINE)


@dataclass(frozen=True)
class PilotConfig:
    """Configuration for scaffolding a blinded A/B/C evaluation pilot."""

    experiment: str
    conditions: tuple[str, ...]
    tasks: tuple[str, ...]
    replicates: int
    seed: int
    min_margin: float


@dataclass(frozen=True)
class SubmissionEntry:
    """Unblinded mapping from an opaque submission ID to its pilot slot."""

    submission_id: str
    task: str
    condition: str
    replicate: int


@dataclass(frozen=True)
class PilotManifest:
    """Complete unblinded manifest written by scaffold and read by scorer."""

    experiment: str
    seed: int
    min_margin: float
    conditions: tuple[str, ...]
    tasks: tuple[str, ...]
    replicates: int
    entries: tuple[SubmissionEntry, ...]


@dataclass(frozen=True)
class ScoreRecord:
    """Validated judge score for a single blinded submission."""

    submission_id: str
    score: float
    probe_passed: bool
    notes: str


@dataclass(frozen=True)
class ConditionSummary:
    """Aggregated score statistics for one condition."""

    condition: str
    count: int
    scores: tuple[float, ...]
    median: float
    mean: float
    minimum: float
    maximum: float
    spread: float
    probe_passed: int
    probe_pass_rate: float


@dataclass(frozen=True)
class PairwiseComparison:
    """Pre-registered prune decision comparing a larger condition to a smaller one."""

    candidate: str
    baseline: str
    candidate_median: float
    baseline_median: float
    margin: float
    min_margin: float
    verdict: Verdict


@dataclass(frozen=True)
class PilotScorecard:
    """Unblinded deterministic evaluation report."""

    experiment: str
    min_margin: float
    total_submissions: int
    conditions: tuple[ConditionSummary, ...]
    comparisons: tuple[PairwiseComparison, ...]


def parse_csv_names(raw: str, label: str) -> tuple[str, ...]:
    """Split a comma-separated list into unique non-empty identifiers."""
    items = tuple(part.strip() for part in raw.split(",") if part.strip())
    if not items:
        raise ValueError(f"{label} must contain at least one non-empty entry")
    if len(set(items)) != len(items):
        raise ValueError(f"{label} contains duplicate entries")
    return items


def build_manifest(config: PilotConfig) -> PilotManifest:
    """Assign deterministic shuffled opaque submission IDs to all pilot slots."""
    if len(config.conditions) < 2:
        raise ValueError("at least two conditions are required")
    if config.replicates < 1:
        raise ValueError("replicates must be at least 1")
    if not math.isfinite(config.min_margin):
        raise ValueError("min_margin must be finite")

    slots = [
        (task, condition, replicate)
        for task in config.tasks
        for condition in config.conditions
        for replicate in range(1, config.replicates + 1)
    ]
    random.Random(config.seed).shuffle(slots)
    width = max(2, len(str(len(slots))))
    entries = tuple(
        SubmissionEntry(f"sub-{idx:0{width}d}", task, condition, replicate)
        for idx, (task, condition, replicate) in enumerate(slots, 1)
    )
    return PilotManifest(
        experiment=config.experiment,
        seed=config.seed,
        min_margin=config.min_margin,
        conditions=config.conditions,
        tasks=config.tasks,
        replicates=config.replicates,
        entries=entries,
    )


def scaffold_pilot(
    out_dir: Path, config: PilotConfig, *, force: bool = False
) -> PilotManifest:
    """Create deterministic blinded pilot files and artifact directories."""
    manifest_path = out_dir / "manifest.json"
    if manifest_path.exists() and not force:
        raise FileExistsError(f"manifest already exists: {manifest_path}")

    manifest = build_manifest(config)
    artifacts_dir = out_dir / "artifacts"
    artifacts_dir.mkdir(parents=True, exist_ok=True)
    for entry in manifest.entries:
        (artifacts_dir / entry.submission_id).mkdir(exist_ok=True)

    files: dict[str, object] = {
        "manifest.json": asdict(manifest),
        "blinded_queue.json": {
            "experiment": manifest.experiment,
            "min_margin": manifest.min_margin,
            "items": [
                {
                    "submission_id": e.submission_id,
                    "task": e.task,
                    "artifact_path": f"artifacts/{e.submission_id}/artifact.txt",
                }
                for e in manifest.entries
            ],
        },
        "scores.template.json": {
            "experiment": manifest.experiment,
            "scores": [
                {
                    "submission_id": e.submission_id,
                    "score": None,
                    "probe_passed": None,
                    "notes": "",
                }
                for e in manifest.entries
            ],
        },
    }
    for name, payload in files.items():
        (out_dir / name).write_text(
            json.dumps(payload, indent=2) + "\n", encoding="utf-8"
        )

    rubric = "\n".join(
        [
            f"# Blinded Pilot Rubric: {manifest.experiment}",
            "",
            f"- Submissions to grade: {len(manifest.entries)}",
            f"- Pre-registered keep threshold: median margin >= {manifest.min_margin:g}",
            "- Grade artifacts strictly from `artifacts/<submission_id>/artifact.txt`.",
            "- Fill `score` (numeric) and `probe_passed` (`true`/`false`) in `scores.template.json`.",
            "",
        ]
    )
    (out_dir / "rubric.md").write_text(rubric, encoding="utf-8")
    return manifest


def load_manifest(path: Path) -> PilotManifest:
    """Load and validate a pilot manifest JSON file."""
    with path.open(encoding="utf-8") as handle:
        raw = json.load(handle)
    if not isinstance(raw, dict):
        raise ValueError("manifest JSON root must be an object")
    required = (
        "experiment",
        "seed",
        "min_margin",
        "conditions",
        "tasks",
        "replicates",
        "entries",
    )
    missing = [key for key in required if key not in raw]
    if missing:
        raise ValueError(f"manifest missing fields: {', '.join(missing)}")
    entries = tuple(
        SubmissionEntry(
            submission_id=str(item["submission_id"]),
            task=str(item["task"]),
            condition=str(item["condition"]),
            replicate=int(item["replicate"]),
        )
        for item in raw["entries"]
    )
    return PilotManifest(
        experiment=str(raw["experiment"]),
        seed=int(raw["seed"]),
        min_margin=float(raw["min_margin"]),
        conditions=tuple(str(c) for c in raw["conditions"]),
        tasks=tuple(str(t) for t in raw["tasks"]),
        replicates=int(raw["replicates"]),
        entries=entries,
    )


def sanitize_artifact_text(
    text: str, extra_tokens: Sequence[str] = ()
) -> tuple[str, int]:
    """Redact commit SHAs, branch refs, git headers, and explicit leak tokens."""
    rules: list[tuple[re.Pattern[str], str]] = [
        (_HEADER_RE, "[REDACTED_HEADER]"),
        (_COMMIT_SHA_RE, "commit [REDACTED_SHA]"),
        (_REF_RE, "[REDACTED_REF]"),
    ]
    rules.extend(
        (re.compile(re.escape(token), re.IGNORECASE), "[REDACTED]")
        for token in extra_tokens
        if token
    )
    cleaned = text
    redactions = 0
    for pattern, replacement in rules:
        cleaned, count = pattern.subn(replacement, cleaned)
        redactions += count
    return cleaned, redactions


def blind_artifact(
    manifest_path: Path,
    submission_id: str,
    input_path: Path,
    extra_tokens: Sequence[str] = (),
) -> tuple[Path, int]:
    """Sanitize a raw artifact and write it to the submission's blinded slot."""
    manifest = load_manifest(manifest_path)
    if submission_id not in {entry.submission_id for entry in manifest.entries}:
        raise ValueError(f"unknown submission_id: {submission_id}")
    raw_text = input_path.read_text(encoding="utf-8", errors="replace")
    cleaned, redactions = sanitize_artifact_text(raw_text, extra_tokens=extra_tokens)
    target = manifest_path.parent / "artifacts" / submission_id / "artifact.txt"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(cleaned, encoding="utf-8")
    return target, redactions


def _parse_score_item(item: object) -> ScoreRecord:
    """Validate and convert one raw score dictionary into a ScoreRecord."""
    if not isinstance(item, dict):
        raise ValueError("each score entry must be an object")
    sub_id = item.get("submission_id")
    score = item.get("score")
    probe = item.get("probe_passed")
    if not isinstance(sub_id, str) or not sub_id:
        raise ValueError("score entry missing string submission_id")
    if (
        isinstance(score, bool)
        or not isinstance(score, (int, float))
        or not math.isfinite(score)
    ):
        raise ValueError(f"score for {sub_id} must be a finite number")
    if not isinstance(probe, bool):
        raise ValueError(f"probe_passed for {sub_id} must be a boolean")
    return ScoreRecord(sub_id, float(score), probe, str(item.get("notes", "")))


def load_scores(path: Path) -> tuple[ScoreRecord, ...]:
    """Load and validate blinded judge scores from JSON."""
    with path.open(encoding="utf-8") as handle:
        raw = json.load(handle)
    if not isinstance(raw, dict) or not isinstance(raw.get("scores"), list):
        raise ValueError("scores JSON must contain a 'scores' list")
    return tuple(_parse_score_item(item) for item in raw["scores"])


def _summarize_condition(
    condition: str, records: Sequence[ScoreRecord]
) -> ConditionSummary:
    """Compute sorted median, mean, spread, and probe pass rate for one condition."""
    vals = tuple(sorted(rec.score for rec in records))
    passed = sum(1 for rec in records if rec.probe_passed)
    return ConditionSummary(
        condition=condition,
        count=len(vals),
        scores=vals,
        median=round(statistics.median(vals), 4),
        mean=round(statistics.fmean(vals), 4),
        minimum=vals[0],
        maximum=vals[-1],
        spread=round(vals[-1] - vals[0], 4),
        probe_passed=passed,
        probe_pass_rate=round(passed / len(vals), 4),
    )


def aggregate_scores(
    manifest: PilotManifest, records: Sequence[ScoreRecord]
) -> PilotScorecard:
    """Unblind judge scores and evaluate the pre-registered pairwise prune rule."""
    by_id: dict[str, ScoreRecord] = {}
    for record in records:
        if record.submission_id in by_id:
            raise ValueError(f"duplicate score for {record.submission_id}")
        by_id[record.submission_id] = record

    expected_ids = {entry.submission_id for entry in manifest.entries}
    missing = sorted(expected_ids - set(by_id))
    extra = sorted(set(by_id) - expected_ids)
    if missing:
        raise ValueError(f"missing scores for submissions: {', '.join(missing)}")
    if extra:
        raise ValueError(f"unknown submissions in scores: {', '.join(extra)}")

    grouped: dict[str, list[ScoreRecord]] = {cond: [] for cond in manifest.conditions}
    for entry in manifest.entries:
        grouped[entry.condition].append(by_id[entry.submission_id])

    summaries = tuple(
        _summarize_condition(cond, grouped[cond]) for cond in manifest.conditions
    )
    medians = {item.condition: item.median for item in summaries}
    comparisons = tuple(
        PairwiseComparison(
            candidate=candidate,
            baseline=baseline,
            candidate_median=medians[candidate],
            baseline_median=medians[baseline],
            margin=round(medians[candidate] - medians[baseline], 4),
            min_margin=manifest.min_margin,
            verdict="keep"
            if round(medians[candidate] - medians[baseline], 4) >= manifest.min_margin
            else "prune",
        )
        for idx, candidate in enumerate(manifest.conditions)
        for baseline in manifest.conditions[idx + 1 :]
    )
    return PilotScorecard(
        experiment=manifest.experiment,
        min_margin=manifest.min_margin,
        total_submissions=len(manifest.entries),
        conditions=summaries,
        comparisons=comparisons,
    )


def format_scorecard_markdown(scorecard: PilotScorecard) -> str:
    """Format an unblinded pilot scorecard as concise Markdown."""
    cond_rows = [
        f"| {c.condition} | {c.count} | {c.median:g} | {c.mean:g} | "
        f"{c.minimum:g} | {c.maximum:g} | {c.spread:g} | {c.probe_passed}/{c.count} |"
        for c in scorecard.conditions
    ]
    cmp_rows = [
        f"| {p.candidate} vs {p.baseline} | {p.candidate_median:g} | "
        f"{p.baseline_median:g} | {p.margin:+g} | {p.verdict} |"
        for p in scorecard.comparisons
    ]
    lines = [
        f"# Pilot Scorecard: {scorecard.experiment}",
        "",
        f"Submissions: {scorecard.total_submissions} | "
        f"Pre-registered keep margin: >= {scorecard.min_margin:g}",
        "",
        "## Condition summary",
        "",
        "| Condition | N | Median | Mean | Min | Max | Spread | Probe pass |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
        *cond_rows,
        "",
        "## Pre-registered prune decisions",
        "",
        "| Comparison | Candidate median | Baseline median | Margin | Verdict |",
        "| --- | --- | --- | --- | --- |",
        *cmp_rows,
        "",
    ]
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    """Build the CLI argument parser for pilot_harness."""
    parser = argparse.ArgumentParser(
        description="Scaffold, blind, and score deterministic A/B/C pilot evaluations."
    )
    subparsers = parser.add_subparsers(dest="command", required=True)

    init_cmd = subparsers.add_parser("init", help="Scaffold a blinded pilot workspace.")
    init_cmd.add_argument("--out", type=Path, required=True)
    init_cmd.add_argument("--experiment", default="ablation-pilot")
    init_cmd.add_argument("--conditions", default="A,B,C")
    init_cmd.add_argument("--tasks", default="task-1")
    init_cmd.add_argument("--replicates", type=int, default=3)
    init_cmd.add_argument("--seed", type=int, default=42)
    init_cmd.add_argument("--min-margin", type=float, default=2.0)
    init_cmd.add_argument("--force", action="store_true")

    blind_cmd = subparsers.add_parser("blind", help="Sanitize and store one artifact.")
    blind_cmd.add_argument("--manifest", type=Path, required=True)
    blind_cmd.add_argument("--submission", required=True)
    blind_cmd.add_argument("--input", type=Path, required=True)
    blind_cmd.add_argument("--redact", action="append", default=[])

    score_cmd = subparsers.add_parser("score", help="Unblind and aggregate scores.")
    score_cmd.add_argument("--manifest", type=Path, required=True)
    score_cmd.add_argument("--scores", type=Path, required=True)
    score_cmd.add_argument("--format", choices=("markdown", "json"), default="markdown")
    score_cmd.add_argument("--out", type=Path, default=None)

    return parser


def _run_command(args: argparse.Namespace) -> int:
    """Execute one parsed CLI subcommand."""
    if args.command == "init":
        config = PilotConfig(
            experiment=args.experiment,
            conditions=parse_csv_names(args.conditions, "conditions"),
            tasks=parse_csv_names(args.tasks, "tasks"),
            replicates=args.replicates,
            seed=args.seed,
            min_margin=args.min_margin,
        )
        manifest = scaffold_pilot(args.out, config, force=args.force)
        print(
            f"scaffolded {manifest.experiment}: {len(manifest.entries)} blinded submissions in {args.out}"
        )
        return 0

    if args.command == "blind":
        target, redactions = blind_artifact(
            args.manifest, args.submission, args.input, args.redact
        )
        print(f"blinded {args.submission}: {redactions} redactions -> {target}")
        return 0

    scorecard = aggregate_scores(load_manifest(args.manifest), load_scores(args.scores))
    rendered = (
        json.dumps(asdict(scorecard), indent=2) + "\n"
        if args.format == "json"
        else format_scorecard_markdown(scorecard)
    )
    if args.out is not None:
        args.out.write_text(rendered, encoding="utf-8")
    sys.stdout.write(rendered)
    return 0


def main(argv: Sequence[str] | None = None) -> int:
    """Run the blinded pilot harness CLI."""
    args = build_parser().parse_args(argv)
    try:
        return _run_command(args)
    except (FileExistsError, FileNotFoundError, ValueError, KeyError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
