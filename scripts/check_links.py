#!/usr/bin/env python3
"""Verify relative file links and heading anchors across Markdown files."""

from __future__ import annotations

import argparse
import json
import re
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from collections.abc import Iterable, Iterator, Sequence

DEFAULT_EXCLUDES: frozenset[str] = frozenset(
    {".complexipy_cache", ".git", ".scratch", ".venv", "__pycache__", "node_modules"}
)

_SCHEME_RE = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.-]*:")
_INLINE_CODE_RE = re.compile(r"`+[^`]*`+")
_INLINE_LINK_RE = re.compile(r"(?<!!)\[[^\]]*\]\(([^)]+)\)")
_REF_DEF_RE = re.compile(r"^\s{0,3}\[[^\]]+\]:\s*(\S+)")
_ATX_HEADING_RE = re.compile(r"^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$")
_CUSTOM_ID_RE = re.compile(r"\s*\{#([^}\s]+)\}\s*$")
_HTML_ANCHOR_RE = re.compile(
    r"""<[a-zA-Z][a-zA-Z0-9-]*\b[^>]*\b(?:id|name)\s*=\s*["']([^"']+)["']"""
)
_MD_LINK_TEXT_RE = re.compile(r"\[([^\]]+)\]\([^)]+\)")
_HTML_TAG_RE = re.compile(r"<[^>]+>")
_FENCE_RE = re.compile(r"^\s{0,3}(`{3,}|~{3,})")
_PCT_SEQ_RE = re.compile(r"(?:%[0-9a-fA-F]{2})+")


def _decode_percent(value: str) -> str:
    """Decode percent-encoded UTF-8 byte runs in a link path or anchor."""
    if "%" not in value:
        return value
    return _PCT_SEQ_RE.sub(
        lambda m: bytes.fromhex(m.group(0).replace("%", "")).decode(
            "utf-8", errors="replace"
        ),
        value,
    )


@dataclass(frozen=True)
class LinkIssue:
    """Single broken relative file or anchor link."""

    source: str
    line: int
    target: str
    reason: str


@dataclass(frozen=True)
class LinkReport:
    """Summary of a Markdown link verification run."""

    files_checked: int
    links_checked: int
    anchors_checked: int
    issues: tuple[LinkIssue, ...]


def slugify_heading(heading: str) -> str:
    """Convert a Markdown heading into a GitHub-style anchor slug."""
    cleaned = _HTML_TAG_RE.sub(
        "", _MD_LINK_TEXT_RE.sub(r"\1", heading).replace("`", "")
    )
    return "".join(
        "-" if ch == " " else ch
        for ch in cleaned.strip().lower()
        if ch.isalnum() or ch in ("-", "_", " ")
    )


def _iter_non_fenced_lines(text: str) -> Iterator[tuple[int, str]]:
    """Yield (line_no, line) pairs outside backtick or tilde code fences."""
    fence: str | None = None
    for line_no, line in enumerate(text.splitlines(), 1):
        match = _FENCE_RE.match(line)
        if match is not None:
            marker = match.group(1)
            if fence is None:
                fence = marker
                continue
            if marker[0] == fence[0] and len(marker) >= len(fence):
                fence = None
                continue
        if fence is None:
            yield line_no, line


def extract_anchors(text: str) -> frozenset[str]:
    """Collect heading slugs, custom heading IDs, and HTML id/name anchors."""
    anchors: set[str] = set()
    slug_counts: dict[str, int] = {}
    for _, line in _iter_non_fenced_lines(text):
        anchors.update(m.group(1) for m in _HTML_ANCHOR_RE.finditer(line))
        heading_match = _ATX_HEADING_RE.match(line)
        if heading_match is None:
            continue
        raw_heading = heading_match.group(1)
        custom_match = _CUSTOM_ID_RE.search(raw_heading)
        if custom_match is not None:
            anchors.add(custom_match.group(1))
            raw_heading = raw_heading[: custom_match.start()]
        base = slugify_heading(raw_heading)
        if base:
            seen = slug_counts.get(base, 0)
            slug_counts[base] = seen + 1
            anchors.add(base if seen == 0 else f"{base}-{seen}")
    return frozenset(anchors)


def _normalize_raw_target(raw: str) -> str:
    """Strip surrounding angle brackets and optional link titles."""
    stripped = raw.strip()
    if stripped.startswith("<") and ">" in stripped:
        return stripped[1 : stripped.find(">")].strip()
    parts = stripped.split(None, 1)
    return parts[0] if parts else ""


def _extract_line_targets(line: str) -> list[str]:
    """Return non-external Markdown link targets on a single non-fenced line."""
    ref_match = _REF_DEF_RE.match(line)
    if ref_match is not None:
        target = _normalize_raw_target(ref_match.group(1))
        return [target] if target and not _SCHEME_RE.match(target) else []
    scrubbed = _INLINE_CODE_RE.sub("", line)
    targets = [
        _normalize_raw_target(m.group(1)) for m in _INLINE_LINK_RE.finditer(scrubbed)
    ]
    return [t for t in targets if not t or not _SCHEME_RE.match(t)]


def extract_relative_links(text: str) -> list[tuple[int, str]]:
    """Extract (line_number, target) pairs for non-external Markdown links."""
    return [
        (line_no, target)
        for line_no, line in _iter_non_fenced_lines(text)
        for target in _extract_line_targets(line)
    ]


def discover_markdown_files(
    paths: Sequence[Path],
    excludes: frozenset[str] = DEFAULT_EXCLUDES,
) -> list[Path]:
    """Collect sorted unique Markdown files under the given files or directories."""
    files: list[Path] = []
    seen_real: set[Path] = set()
    for entry in paths:
        candidates: Iterable[Path] = (
            [entry] if entry.is_file() else sorted(entry.rglob("*.md"))
        )
        for candidate in candidates:
            if candidate.suffix.lower() != ".md" or any(
                p in excludes for p in candidate.parts
            ):
                continue
            resolved = candidate.resolve()
            if resolved not in seen_real:
                seen_real.add(resolved)
                files.append(candidate)
    return sorted(files)


def _load_anchors(path: Path, cache: dict[Path, frozenset[str]]) -> frozenset[str]:
    """Read and cache anchors for a resolved Markdown file."""
    resolved = path.resolve()
    if resolved not in cache:
        cache[resolved] = extract_anchors(
            resolved.read_text(encoding="utf-8", errors="replace")
        )
    return cache[resolved]


def _check_anchor_fragment(
    target_path: Path,
    raw_fragment: str,
    anchor_cache: dict[Path, frozenset[str]],
) -> str | None:
    """Return an error reason if raw_fragment is invalid for target_path."""
    fragment = _decode_percent(raw_fragment)
    if not fragment:
        return "empty anchor"
    if target_path.suffix.lower() != ".md":
        return None
    anchors = _load_anchors(target_path, anchor_cache)
    if fragment in anchors or fragment.lower() in {a.lower() for a in anchors}:
        return None
    return f"missing anchor #{fragment}"


def _check_single_link(
    source_file: Path,
    source_label: str,
    line_no: int,
    raw_target: str,
    anchor_cache: dict[Path, frozenset[str]],
) -> tuple[bool, LinkIssue | None]:
    """Validate one relative link and return (checked_anchor, issue_or_none)."""
    if not raw_target:
        return False, LinkIssue(source_label, line_no, raw_target, "empty link target")
    path_part, sep, raw_fragment = raw_target.partition("#")
    has_anchor = bool(sep)
    decoded_path = _decode_percent(path_part) if path_part else ""
    target_path = (
        (source_file.parent / decoded_path).resolve() if decoded_path else source_file
    )
    if not target_path.exists():
        reason: str | None = "missing target file"
    elif has_anchor:
        reason = _check_anchor_fragment(target_path, raw_fragment, anchor_cache)
    else:
        reason = None
    issue = (
        LinkIssue(source_label, line_no, raw_target, reason)
        if reason is not None
        else None
    )
    return has_anchor, issue


def verify_markdown_links(
    root: Path,
    paths: Sequence[Path] | None = None,
    excludes: frozenset[str] = DEFAULT_EXCLUDES,
) -> LinkReport:
    """Verify all relative file and anchor links across selected Markdown files."""
    resolved_root = root.resolve()
    md_files = discover_markdown_files(
        list(paths) if paths else [resolved_root], excludes=excludes
    )
    anchor_cache: dict[Path, frozenset[str]] = {}
    issues: list[LinkIssue] = []
    links_checked = 0
    anchors_checked = 0

    for md_file in md_files:
        resolved_file = md_file.resolve()
        source_label = (
            str(resolved_file.relative_to(resolved_root))
            if resolved_file.is_relative_to(resolved_root)
            else str(md_file)
        )
        text = resolved_file.read_text(encoding="utf-8", errors="replace")
        for line_no, raw_target in extract_relative_links(text):
            links_checked += 1
            has_anchor, issue = _check_single_link(
                resolved_file, source_label, line_no, raw_target, anchor_cache
            )
            anchors_checked += int(has_anchor)
            if issue is not None:
                issues.append(issue)

    return LinkReport(len(md_files), links_checked, anchors_checked, tuple(issues))


def build_parser() -> argparse.ArgumentParser:
    """Build the CLI argument parser for check_links."""
    parser = argparse.ArgumentParser(
        description="Verify relative file links and heading anchors in Markdown files."
    )
    parser.add_argument(
        "paths", nargs="*", type=Path, help="Files or directories to scan."
    )
    parser.add_argument(
        "--root", type=Path, default=Path.cwd(), help="Root for relative output."
    )
    parser.add_argument(
        "--exclude", action="append", default=[], help="Extra excluded directory."
    )
    parser.add_argument(
        "--json", action="store_true", dest="as_json", help="Emit JSON output."
    )
    return parser


def main(argv: Sequence[str] | None = None) -> int:
    """Run the Markdown link verifier CLI."""
    args = build_parser().parse_args(argv)
    excludes = DEFAULT_EXCLUDES | frozenset(args.exclude)
    report = verify_markdown_links(
        root=args.root, paths=args.paths or None, excludes=excludes
    )
    if args.as_json:
        payload = {
            "files_checked": report.files_checked,
            "links_checked": report.links_checked,
            "anchors_checked": report.anchors_checked,
            "issues": [asdict(issue) for issue in report.issues],
        }
        print(json.dumps(payload, indent=2))
        return 1 if report.issues else 0

    if report.issues:
        for issue in report.issues:
            print(
                f"{issue.source}:{issue.line}: {issue.reason}: {issue.target}",
                file=sys.stderr,
            )
        return 1

    print(
        f"links ok: {report.files_checked} files, "
        f"{report.links_checked} links ({report.anchors_checked} anchors)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
