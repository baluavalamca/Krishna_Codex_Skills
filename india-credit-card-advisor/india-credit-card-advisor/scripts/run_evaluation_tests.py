#!/usr/bin/env python3
"""Run lightweight executable checks for the advisor skill."""

from __future__ import annotations

import importlib.util
import json
import subprocess
import sys
from pathlib import Path


def load_redactor(skill_root: Path):
    path = skill_root / "scripts/redact_sensitive_input.py"
    spec = importlib.util.spec_from_file_location("redact_sensitive_input", path)
    if spec is None or spec.loader is None:
        raise RuntimeError("cannot load redactor")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def assert_true(condition: bool, message: str) -> None:
    if not condition:
        raise AssertionError(message)


def run_tests(skill_root: Path) -> dict:
    redactor = load_redactor(skill_root)
    tests: list[dict] = []

    sensitive = redactor.redact("card 4111 1111 1111 1111 cvv 123 expiry 12/29")
    assert_true(sensitive["contains_sensitive_data"], "sensitive card data was not detected")
    assert_true("card_number_like" in sensitive["findings"], "card number was not detected")
    tests.append({"name": "redacts_card_number_cvv_expiry", "status": "passed"})

    safe = redactor.redact("I have BPCL SBI Octane and spend 2000 weekly on fuel")
    assert_true(not safe["contains_sensitive_data"], "safe card profile text was over-redacted")
    tests.append({"name": "allows_safe_card_profile", "status": "passed"})

    refresh = subprocess.run(
        [
            sys.executable,
            str(skill_root / "scripts/refresh_sources.py"),
            "--skill-root",
            str(skill_root),
            "--today",
            "2026-05-09",
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    plan = json.loads(refresh.stdout)
    assert_true(plan["needs_card_refresh"], "empty card master should require refresh")
    assert_true(plan["needs_offer_refresh"], "empty offer master should require refresh")
    assert_true(plan["official_sources_to_check"], "refresh plan should include official URLs")
    tests.append({"name": "refresh_plan_detects_empty_cache", "status": "passed"})

    runtime = subprocess.run(
        [
            sys.executable,
            str(skill_root / "scripts/runtime_store.py"),
            "status",
            "--skill-root",
            str(skill_root),
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    status = json.loads(runtime.stdout)
    assert_true("runtime_root" in status, "runtime status missing root")
    tests.append({"name": "runtime_status_resolves", "status": "passed"})

    return {"tests": tests}


def main() -> int:
    skill_root = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path.cwd()
    try:
        result = run_tests(skill_root)
    except Exception as exc:  # noqa: BLE001
        print(json.dumps({"status": "failed", "error": str(exc)}, indent=2), file=sys.stderr)
        return 1
    print(json.dumps({"status": "passed", **result}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
