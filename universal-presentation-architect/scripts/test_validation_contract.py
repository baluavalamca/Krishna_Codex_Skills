#!/usr/bin/env python3
"""Run positive and negative validation-contract tests for this skill."""

from pathlib import Path
import shutil
import subprocess
import sys
import tempfile


MUTATIONS = [
    (
        "missing routing matrix",
        "references/output-handoff.md",
        lambda text: text.replace("## Routing Matrix", "## Route Matrix"),
    ),
    (
        "missing evidence manifest key",
        "templates/evidence-manifest-template.json",
        lambda text: text.replace('  "freshness_date": "",\n', ""),
    ),
    (
        "missing default prompt invocation",
        "agents/openai.yaml",
        lambda text: text.replace("$universal-presentation-architect", "$wrong-skill"),
    ),
    (
        "missing fallback decision table",
        "references/output-handoff.md",
        lambda text: text.replace("## Fallback Decision Table", "## Fallbacks"),
    ),
]


def run_validator(skill_dir: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        [sys.executable, str(skill_dir / "scripts/validate_skill_payload.py"), str(skill_dir)],
        text=True,
        capture_output=True,
    )


def copy_skill(src: Path, dst: Path) -> None:
    ignore = shutil.ignore_patterns("__pycache__", "*.pyc")
    shutil.copytree(src, dst, ignore=ignore)


def main() -> int:
    skill_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
    baseline = run_validator(skill_dir)
    if baseline.returncode != 0:
        print("Baseline validation failed:")
        print(baseline.stdout + baseline.stderr)
        return 1

    with tempfile.TemporaryDirectory(prefix="upa-validation-") as tmp:
        tmp_root = Path(tmp)
        for name, rel, mutate in MUTATIONS:
            case_dir = tmp_root / name.replace(" ", "-")
            copy_skill(skill_dir, case_dir)
            target = case_dir / rel
            target.write_text(mutate(target.read_text(encoding="utf-8")), encoding="utf-8")
            result = run_validator(case_dir)
            if result.returncode == 0:
                print(f"Negative test unexpectedly passed: {name}")
                return 1

    fixture_commands = [
        ("scripts/validate_design_brief.py", "tests/fixtures/design-brief-sample.md"),
        ("scripts/validate_slide_plan.py", "tests/fixtures/slide-plan-sample.md"),
        ("scripts/validate_evidence_manifest.py", "tests/fixtures/evidence-manifest-sample.json"),
        ("scripts/validate_html_deck.py", "tests/fixtures/html-deck-sample.html"),
    ]
    for script_rel, fixture_rel in fixture_commands:
        result = subprocess.run(
            [sys.executable, str(skill_dir / script_rel), str(skill_dir / fixture_rel)],
            text=True,
            capture_output=True,
        )
        if result.returncode != 0:
            print(f"Fixture validation failed for {fixture_rel}:")
            print(result.stdout + result.stderr)
            return 1

    print("Validation contract tests passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
