#!/usr/bin/env python3
"""Assemble Markdown artifacts into a final architecture report draft."""

from __future__ import annotations

import argparse
from datetime import date
from pathlib import Path


ORDER = [
    "architecture-vision.md",
    "solution-architecture-document.md",
    "nfr-catalog.md",
    "security-architecture.md",
    "data-architecture.md",
    "integration-architecture.md",
    "deployment-architecture.md",
    "observability-architecture.md",
    "backup-dr-architecture.md",
    "well-architected-review.md",
    "production-readiness-review.md",
    "architecture-governance-checklist.md",
    "architecture-handover.md",
]


def title_from(path: Path) -> str:
    first = path.read_text(encoding="utf-8").splitlines()[0].strip()
    return first.lstrip("# ").strip() if first.startswith("#") else path.stem.replace("-", " ").title()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("input_dir", help="Directory containing Markdown architecture artifacts")
    parser.add_argument("--out", required=True, help="Output final report Markdown path")
    args = parser.parse_args()

    input_dir = Path(args.input_dir)
    files = []
    for name in ORDER:
        candidate = input_dir / name
        if candidate.exists():
            files.append(candidate)
    files.extend(sorted(p for p in input_dir.glob("*.md") if p not in files and not p.name.startswith(".")))

    if not files:
        print(f"ERROR: no Markdown files found in {input_dir}")
        return 2

    lines = [
        "# Final Architecture Report",
        "",
        f"Generated: {date.today().isoformat()}",
        "",
        "## Executive Summary",
        "This report assembles validated architecture artifacts. Confirm all open risks, assumptions, and signoff criteria before treating it as approved.",
        "",
        "## Table of Contents",
    ]
    for index, file in enumerate(files, start=1):
        lines.append(f"{index}. {title_from(file)}")
    lines.append("")

    for file in files:
        lines.extend(["---", "", file.read_text(encoding="utf-8").strip(), ""])

    out = Path(args.out)
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text("\n".join(lines), encoding="utf-8")
    print(f"Final report assembled: {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
