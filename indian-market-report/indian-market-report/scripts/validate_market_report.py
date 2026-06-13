#!/usr/bin/env python3
"""Validate Indian market intelligence skill resources and report cells."""

from __future__ import annotations

import argparse
import json
from pathlib import Path


REQUIRED_SKILL_FILES = [
    "SKILL.md",
    "references/telegram-source-master.yaml",
    "references/official-source-master.yaml",
    "references/requirements-master.yaml",
    "references/freshness-policy.yaml",
    "references/gmail-query-master.yaml",
    "references/eod_market_report_template.html",
    "references/market-data-fill-policy.yaml",
    "references/ipo-source-hierarchy.yaml",
    "references/html-presentation-template.md",
    "scripts/fetch_telegram_sources.py",
    "scripts/extract_artifacts.py",
    "scripts/search_gmail_finance.py",
    "scripts/fetch_official_market_data.py",
    "scripts/build_market_cells.py",
    "scripts/build_html_presentation.mjs",
    "scripts/validate_market_report.py",
    "scripts/validate_html_presentation.mjs",
    "agents/openai.yaml",
]

REQUIRED_CELL_FIELDS = [
    "section",
    "headline",
    "one_line_summary",
    "sentiment",
    "market_impact",
    "action_label",
    "freshness",
    "confidence",
    "source_quality",
    "source_links",
]


def validate_skill(root: Path) -> list[str]:
    errors = []
    for rel in REQUIRED_SKILL_FILES:
        if not (root / rel).exists():
            errors.append(f"Missing required file: {rel}")
    skill = (root / "SKILL.md").read_text(encoding="utf-8") if (root / "SKILL.md").exists() else ""
    for term in ["SEBI", "freshness", "source", "HTML PPT", "sentiment", "impact", "yfinance", "IPO", "canonical template"]:
        if term.lower() not in skill.lower():
            errors.append(f"SKILL.md missing expected concept: {term}")
    return errors


def validate_cells(report: Path) -> list[str]:
    errors = []
    data = json.loads(report.read_text(encoding="utf-8"))
    cells = data.get("cells", [])
    if not cells:
        errors.append("Report has no cells")
    for i, cell in enumerate(cells):
        for field in REQUIRED_CELL_FIELDS:
            if field not in cell or cell[field] in ("", [], None):
                errors.append(f"Cell {i} missing {field}")
        if cell.get("action_label") in {"consider", "watch"} and cell.get("freshness") == "stale":
            errors.append(f"Cell {i} uses stale data for action label {cell.get('action_label')}")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--skill-root", required=True)
    parser.add_argument("--report-json")
    args = parser.parse_args()
    errors = validate_skill(Path(args.skill_root))
    if args.report_json:
        errors.extend(validate_cells(Path(args.report_json)))
    if errors:
        print("\n".join(errors))
        return 1
    print("Indian market intelligence skill validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
