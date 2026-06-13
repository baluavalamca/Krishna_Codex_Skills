#!/usr/bin/env python3
"""Static validation for a generated HTML slide deck."""

from pathlib import Path
import sys

REQUIRED_TERMS = [
    "<!doctype html>",
    "<meta name=\"viewport\"",
    "aspect-ratio:16/9",
    "data-slide",
    "Slide controls",
    "keydown",
    "progress",
]


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: validate_html_deck.py <deck.html>")
        return 1
    text = Path(sys.argv[1]).read_text(encoding="utf-8").lower()
    missing = [term for term in REQUIRED_TERMS if term.lower() not in text]
    if missing:
        print("HTML deck missing required static terms:")
        for term in missing:
            print(f"- {term}")
        return 1
    print("HTML deck static validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
