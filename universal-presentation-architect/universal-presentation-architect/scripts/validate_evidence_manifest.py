#!/usr/bin/env python3
"""Validate a Universal Presentation Architect evidence manifest."""

import json
from pathlib import Path
import sys

REQUIRED_TOP_LEVEL = {
    "deck_title",
    "created_date",
    "research_required",
    "freshness_date",
    "sources",
    "assumptions",
    "limitations",
    "disclaimers",
}

REQUIRED_SOURCE = {
    "title",
    "url_or_path",
    "source_type",
    "retrieved_date",
    "used_for_slides",
    "notes",
}


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: validate_evidence_manifest.py <evidence-manifest.json>")
        return 1
    data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    missing = REQUIRED_TOP_LEVEL - set(data)
    if missing:
        print("Evidence manifest missing top-level keys:")
        for key in sorted(missing):
            print(f"- {key}")
        return 1
    if data["research_required"] and not data["sources"]:
        print("Evidence manifest requires at least one source when research_required is true.")
        return 1
    for index, source in enumerate(data.get("sources", []), start=1):
        source_missing = REQUIRED_SOURCE - set(source)
        if source_missing:
            print(f"Source {index} missing keys: {', '.join(sorted(source_missing))}")
            return 1
    print("Evidence manifest validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
