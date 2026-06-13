#!/usr/bin/env python3
"""Validate a Universal Presentation Architect design brief."""

from pathlib import Path
import sys

REQUIRED_SECTIONS = [
    "## Topic",
    "## Audience",
    "## Presentation Intent",
    "## Module Strategy",
    "## Research Plan",
    "## Theme",
    "## Visual Asset Plan",
    "## Output Format",
    "## Accessibility",
    "## Assumptions",
]


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: validate_design_brief.py <brief.md>")
        return 1
    text = Path(sys.argv[1]).read_text(encoding="utf-8")
    missing = [section for section in REQUIRED_SECTIONS if section not in text]
    if missing:
        print("Design brief missing sections:")
        for section in missing:
            print(f"- {section}")
        return 1
    print("Design brief validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
