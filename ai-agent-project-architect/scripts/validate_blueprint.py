#!/usr/bin/env python3
"""Validate AI agent project blueprint deliverables.

This script is intentionally dependency-free so it works in minimal Codex runtimes.
It checks generated blueprint packs, not this skill's own templates.
"""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path


REQUIRED_SECTIONS = {
    "objective": r"\b(objective|goal|purpose)\b",
    "non_goals": r"\b(non[- ]?goals?|out of scope)\b",
    "assumptions": r"\bassumptions?\b",
    "research": r"\b(research notes?|official docs?|research manifest|source[s]?)\b",
    "features": r"\b(feature selection|feature checklist|capabilit(?:y|ies))\b",
    "architecture": r"\b(architecture|system design|component model)\b",
    "project_structure": r"\b(project structure|folder structure|module layout)\b",
    "dependencies": r"\b(dependencies|packages|install commands?)\b",
    "environment": r"\b(environment variables?|configuration|\.env\.example)\b",
    "contracts": r"\b(contract[s]?|provider abstraction|model router|tool schema|mcp)\b",
    "implementation_phases": r"\b(implementation phases?|delivery phases?|milestones?)\b",
    "security": r"\b(security|authn|authz|authorization|threat model)\b",
    "observability": r"\b(observability|logging|metrics|tracing|slo[s]?)\b",
    "evaluation": r"\b(evaluation|evals?|golden dataset|regression set)\b",
    "deployment": r"\b(deployment|docker|kubernetes|runtime platform)\b",
    "disaster_recovery": r"\b(disaster recovery|dr\b|rpo|rto|backup|restore)\b",
    "testing": r"\b(testing|tests|acceptance criteria|quality gates?)\b",
}

RECOMMENDED_CONCEPTS = {
    "adr": r"\b(adr|architecture decision record)\b",
    "threat_model": r"\b(threat model|stride|prompt injection)\b",
    "tool_allowlist": r"\b(tool allowlist|allowlisted tools?|mcp allowlist)\b",
    "idempotency": r"\b(idempotency|idempotent)\b",
    "rate_limits": r"\b(rate limits?|quotas?|backoff)\b",
    "audit": r"\b(audit log|audit event|audit trail)\b",
    "human_approval": r"\b(human approval|human[- ]in[- ]the[- ]loop|approval gate)\b",
}

PLACEHOLDER_PATTERNS = [
    r"\bTODO\b",
    r"\bTBD\b",
    r"<[^>\n]{2,80}>",
    r"\[TODO[^\]]*\]",
]


def collect_markdown(target: Path) -> list[Path]:
    if target.is_file():
        return [target]
    ignored_parts = {".git", ".venv", "venv", "node_modules", "__pycache__"}
    files: list[Path] = []
    for path in target.rglob("*.md"):
        if ignored_parts.intersection(path.parts):
            continue
        files.append(path)
    return sorted(files)


def read_all(files: list[Path]) -> str:
    chunks = []
    for path in files:
        try:
            chunks.append(path.read_text(encoding="utf-8"))
        except UnicodeDecodeError:
            chunks.append(path.read_text(encoding="utf-8", errors="replace"))
    return "\n\n".join(chunks)


def missing_patterns(text: str, patterns: dict[str, str]) -> list[str]:
    return [
        name
        for name, pattern in patterns.items()
        if not re.search(pattern, text, flags=re.IGNORECASE)
    ]


def find_placeholders(text: str) -> list[str]:
    hits: list[str] = []
    for pattern in PLACEHOLDER_PATTERNS:
        hits.extend(re.findall(pattern, text, flags=re.IGNORECASE))
    return sorted(set(hits))


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Validate an AI agent project blueprint or generated-docs folder."
    )
    parser.add_argument("target", help="Markdown blueprint file or generated deliverable folder")
    parser.add_argument(
        "--allow-placeholders",
        action="store_true",
        help="Allow TODO/TBD/<placeholder> text, useful for validating starter templates.",
    )
    parser.add_argument(
        "--strict",
        action="store_true",
        help="Fail on missing recommended concepts, not only required sections.",
    )
    args = parser.parse_args()

    target = Path(args.target).resolve()
    if not target.exists():
        print(f"ERROR: target does not exist: {target}", file=sys.stderr)
        return 2

    files = collect_markdown(target)
    if not files:
        print(f"ERROR: no Markdown files found under: {target}", file=sys.stderr)
        return 2

    text = read_all(files)
    failures: list[str] = []

    missing_required = missing_patterns(text, REQUIRED_SECTIONS)
    if missing_required:
        failures.append("Missing required sections/concepts: " + ", ".join(missing_required))

    missing_recommended = missing_patterns(text, RECOMMENDED_CONCEPTS)
    if args.strict and missing_recommended:
        failures.append("Missing recommended concepts: " + ", ".join(missing_recommended))

    placeholders = find_placeholders(text)
    if placeholders and not args.allow_placeholders:
        preview = ", ".join(placeholders[:10])
        failures.append(f"Unresolved placeholders found: {preview}")

    if failures:
        print("Blueprint validation failed:")
        for failure in failures:
            print(f"- {failure}")
        print(f"Checked {len(files)} Markdown file(s).")
        return 1

    print("Blueprint validation passed.")
    print(f"Checked {len(files)} Markdown file(s).")
    if missing_recommended:
        print("Recommended but not required concepts missing: " + ", ".join(missing_recommended))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
