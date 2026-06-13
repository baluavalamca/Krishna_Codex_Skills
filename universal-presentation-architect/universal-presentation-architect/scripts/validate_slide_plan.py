#!/usr/bin/env python3
"""Validate a Universal Presentation Architect slide plan."""

from pathlib import Path
import re
import sys

REQUIRED_FIELDS = [
    "Title:",
    "Main message:",
    "Layout:",
    "Visuals:",
    "Speaker notes:",
    "QA notes:",
]


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: validate_slide_plan.py <slide-plan.md>")
        return 1
    text = Path(sys.argv[1]).read_text(encoding="utf-8")
    if not re.findall(r"^## Slide \d+", text, flags=re.MULTILINE):
        print("Slide plan must contain at least one '## Slide N' section.")
        return 1
    missing = [field for field in REQUIRED_FIELDS if field not in text]
    if missing:
        print("Slide plan missing fields:")
        for field in missing:
            print(f"- {field}")
        return 1
    print("Slide plan validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
