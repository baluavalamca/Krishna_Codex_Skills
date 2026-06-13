#!/usr/bin/env python3
"""Validate an IPO analysis report for required sections and safety language."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path


REQUIRED_SECTIONS = [
    "Executive Verdict",
    "Company And Business Model",
    "Company Profile And History",
    "Product Portfolio, Revenue Share, And Competitive Products",
    "Scope Of Business",
    "Demand Analysis",
    "Business Sustainability",
    "Competitor Analysis",
    "Financial Quality",
    "IPO Structure",
    "IPO Timeline And Investor Category Details",
    "Valuation",
    "Risk Factors",
    "Market Sentiment And Sentiment Analysis",
    "Pre-Apply Checklist",
    "Scoring And Final View",
    "Final Verdict",
    "Data Acquisition Log",
]

REQUIRED_TERMS = [
    "research support",
    "GMP",
    "unofficial",
    "SEBI-registered adviser",
]


def normalize(text: str) -> str:
    return re.sub(r"\s+", " ", text).strip().lower()


def has_heading(text: str, heading: str) -> bool:
    pattern = rf"(?im)^#+\s+{re.escape(heading)}\s*$"
    return re.search(pattern, text) is not None


def count_links(text: str) -> int:
    markdown_links = re.findall(r"\[[^\]]+\]\((https?://[^)]+)\)", text)
    bare_links = re.findall(r"(?<!\()https?://\S+", text)
    return len(markdown_links) + len(bare_links)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path, help="Markdown IPO report to validate")
    parser.add_argument("--min-links", type=int, default=3, help="Minimum source links expected")
    args = parser.parse_args()

    if not args.report.exists():
        print(f"ERROR: report not found: {args.report}", file=sys.stderr)
        return 2

    text = args.report.read_text(encoding="utf-8")
    normalized = normalize(text)
    failures: list[str] = []

    for section in REQUIRED_SECTIONS:
        if not has_heading(text, section):
            failures.append(f"Missing required section heading: {section}")

    for term in REQUIRED_TERMS:
        if term.lower() not in normalized:
            failures.append(f"Missing required safety/evidence term: {term}")

    if count_links(text) < args.min_links:
        failures.append(f"Expected at least {args.min_links} source links")

    if not re.search(r"(?i)\b(consider|watch|avoid|wait)\b", text):
        failures.append("Missing final label: Consider, Watch, Avoid, or Wait")

    if not re.search(r"(?i)\b(score|weighted score)\b.*\b(100|/100)\b", text):
        failures.append("Missing score out of 100")

    if failures:
        print("IPO report validation failed:")
        for failure in failures:
            print(f"- {failure}")
        return 1

    print("IPO report validation passed")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
