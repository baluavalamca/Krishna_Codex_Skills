#!/usr/bin/env python3
"""Score production readiness for the Universal Presentation Architect skill."""

from pathlib import Path
import subprocess
import sys

CHECKS = [
    ("Valid entrypoint", "SKILL.md"),
    ("UI metadata", "agents/openai.yaml"),
    ("Output handoff", "references/output-handoff.md"),
    ("Source policy", "references/source-and-citation-policy.md"),
    ("Output quality contract", "references/output-quality-contract.md"),
    ("User guide", "references/user-guide.md"),
    ("Evidence manifest template", "templates/evidence-manifest-template.json"),
    ("Payload validator", "scripts/validate_skill_payload.py"),
    ("Validation tests", "scripts/test_validation_contract.py"),
    ("Design brief validator", "scripts/validate_design_brief.py"),
    ("Slide plan validator", "scripts/validate_slide_plan.py"),
    ("Evidence manifest validator", "scripts/validate_evidence_manifest.py"),
    ("HTML deck validator", "scripts/validate_html_deck.py"),
    ("Design brief fixture", "tests/fixtures/design-brief-sample.md"),
    ("Slide plan fixture", "tests/fixtures/slide-plan-sample.md"),
    ("Evidence manifest fixture", "tests/fixtures/evidence-manifest-sample.json"),
    ("HTML deck fixture", "tests/fixtures/html-deck-sample.html"),
    ("Readiness scorer", "scripts/score_skill_readiness.py"),
    ("Theme token asset", "visual-assets/theme-tokens/premium-editorial.json"),
    ("Asset catalog", "visual-assets/asset-catalog.md"),
    ("Source badge asset", "visual-assets/icons-svg/source-badge.svg"),
    ("Process card asset", "visual-assets/diagram-components/process-flow-card.svg"),
    ("KPI card asset", "visual-assets/dashboard-components/kpi-card.svg"),
]

TERM_CHECKS = [
    ("SKILL.md", "Production Handoff Rules"),
    ("SKILL.md", "source-and-citation-policy.md"),
    ("SKILL.md", "output-quality-contract.md"),
    ("references/output-handoff.md", "Routing Matrix"),
    ("references/output-handoff.md", "Fallback Decision Table"),
    ("references/output-handoff.md", "presentations:Presentations"),
    ("references/output-handoff.md", "frontend-slides"),
    ("references/output-quality-contract.md", "File-Specific Checks"),
    ("references/source-and-citation-policy.md", "Freshness Rules"),
]


def main() -> int:
    skill_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
    passed = []
    failed = []

    for label, rel in CHECKS:
        path = skill_dir / rel
        if path.exists() and path.stat().st_size > 0:
            passed.append(label)
        else:
            failed.append(f"{label}: missing or empty {rel}")

    for rel, term in TERM_CHECKS:
        path = skill_dir / rel
        text = path.read_text(encoding="utf-8") if path.exists() else ""
        if term in text:
            passed.append(f"{rel} contains {term}")
        else:
            failed.append(f"{rel}: missing term {term}")

    commands = [
        ("Payload validator", [sys.executable, str(skill_dir / "scripts/validate_skill_payload.py"), str(skill_dir)]),
        (
            "Validation contract tests",
            [sys.executable, str(skill_dir / "scripts/test_validation_contract.py"), str(skill_dir)],
        ),
        (
            "Design brief fixture validation",
            [
                sys.executable,
                str(skill_dir / "scripts/validate_design_brief.py"),
                str(skill_dir / "tests/fixtures/design-brief-sample.md"),
            ],
        ),
        (
            "Slide plan fixture validation",
            [
                sys.executable,
                str(skill_dir / "scripts/validate_slide_plan.py"),
                str(skill_dir / "tests/fixtures/slide-plan-sample.md"),
            ],
        ),
        (
            "Evidence manifest fixture validation",
            [
                sys.executable,
                str(skill_dir / "scripts/validate_evidence_manifest.py"),
                str(skill_dir / "tests/fixtures/evidence-manifest-sample.json"),
            ],
        ),
        (
            "HTML deck fixture validation",
            [
                sys.executable,
                str(skill_dir / "scripts/validate_html_deck.py"),
                str(skill_dir / "tests/fixtures/html-deck-sample.html"),
            ],
        ),
    ]
    for label, command in commands:
        result = subprocess.run(command, text=True, capture_output=True)
        if result.returncode == 0:
            passed.append(label)
        else:
            failed.append(f"{label} failed: {(result.stdout + result.stderr).strip()}")

    score = round((len(passed) / (len(passed) + len(failed))) * 100)
    print(f"Production readiness score: {score}%")
    if failed:
        print("Failed checks:")
        for item in failed:
            print(f"- {item}")
        return 1
    print("All production readiness checks passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
