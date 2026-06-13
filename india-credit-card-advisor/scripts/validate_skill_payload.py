#!/usr/bin/env python3
"""Validate the converted India credit-card advisor skill package."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path


REQUIRED_FILES = [
    "SKILL.md",
    "agents/openai.yaml",
    "references/user-guide.md",
    "references/official-regulatory-baseline.md",
    "references/source/main.md",
    "references/source/03-official-source-policy.md",
    "references/source/13-response-format.md",
    "references/source/27-privacy-consent-and-retention-policy.md",
    "references/source/28-sensitive-data-redaction-policy.md",
    "schemas/credit-card.schema.json",
    "schemas/offer.schema.json",
    "schemas/user-profile.schema.json",
    "data/issuer-source-registry.json",
    "data/credit-card-master.json",
    "data/offer-master.json",
    "data/user-profile.json",
    "workflows/customer-recommendation-workflow.md",
    "workflows/customer-data-update-workflow.md",
    "scripts/redact_sensitive_input.py",
]

JSON_FILES = [
    "schemas/credit-card.schema.json",
    "schemas/offer.schema.json",
    "schemas/user-profile.schema.json",
    "data/issuer-source-registry.json",
    "data/credit-card-master.json",
    "data/offer-master.json",
    "data/mcc-category-mapping.json",
    "data/user-profile.json",
    "data/user-card-wallet.json",
    "data/user-spend-profile.json",
    "data/recommendation-history.json",
    "data/review-queue.json",
    "data/data-quality-report.json",
]


def fail(message: str) -> None:
    print(f"FAIL: {message}", file=sys.stderr)
    raise SystemExit(1)


def main() -> int:
    root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path.cwd()
    missing = [path for path in REQUIRED_FILES if not (root / path).exists()]
    if missing:
        fail("missing required files: " + ", ".join(missing))

    for disallowed in ["README.md", "CHANGELOG.md"]:
        if (root / disallowed).exists():
            fail(f"root-level {disallowed} should not be included in a Codex skill")

    skill = (root / "SKILL.md").read_text(encoding="utf-8")
    if not skill.startswith("---\n"):
        fail("SKILL.md is missing YAML frontmatter")
    if "name: india-credit-card-advisor" not in skill:
        fail("SKILL.md frontmatter has wrong skill name")
    if "Never ask for, store" not in skill:
        fail("SKILL.md is missing sensitive-data operating rule")
    if "official issuer" not in skill.lower() or "rbi" not in skill.lower():
        fail("SKILL.md is missing official-source guidance")
    if "references/user-guide.md" not in skill:
        fail("SKILL.md must route usage examples to references/user-guide.md")

    baseline = (root / "references/official-regulatory-baseline.md").read_text(encoding="utf-8")
    if "March 07, 2024" not in baseline or "rbi.org.in" not in baseline:
        fail("official regulatory baseline must cite current RBI source URLs")

    guide = (root / "references/user-guide.md").read_text(encoding="utf-8")
    for phrase in [
        "Optimize Existing Cards",
        "Find A New Card",
        "Offer Validity Check",
        "Update My Local Data",
        "$india-credit-card-advisor",
    ]:
        if phrase not in guide:
            fail(f"user guide missing example section: {phrase}")

    for rel_path in JSON_FILES:
        try:
            json.loads((root / rel_path).read_text(encoding="utf-8"))
        except Exception as exc:  # noqa: BLE001
            fail(f"invalid JSON in {rel_path}: {exc}")

    profile = json.loads((root / "data/user-profile.json").read_text(encoding="utf-8"))
    if profile.get("consent_to_store_locally") is not False:
        fail("default user profile must not opt into local storage")

    redactor = (root / "scripts/redact_sensitive_input.py").read_text(encoding="utf-8")
    for marker in ["card_number_like", "aadhaar_like", "pan_like", "expiry_like"]:
        if marker not in redactor:
            fail(f"redactor missing {marker} detection")

    if re.search(r"\bREADME\.md\b|\bCHANGELOG\.md\b", skill):
        fail("SKILL.md should not route agents to README or CHANGELOG")

    print("Skill payload validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
