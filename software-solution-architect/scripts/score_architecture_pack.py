#!/usr/bin/env python3
"""Score architecture pack readiness by evidence coverage."""

from __future__ import annotations

import argparse
import json
import re
from pathlib import Path


DIMENSIONS = {
    "requirements_traceability": ["requirement-to-architecture", "traceability", "validation evidence"],
    "nfr_quality": ["quality attribute", "stimulus", "measure/target", "validation method"],
    "security": ["identity", "authorization", "threat model", "residual risk", "encryption"],
    "operations": ["observability", "runbook", "alert", "slo", "incident"],
    "backup_dr": ["backup", "restore", "rpo", "rto", "disaster recovery"],
    "deployment": ["environment", "release", "rollback", "configuration", "secrets"],
    "evidence": ["official source", "user-provided", "assumption", "evidence"],
    "risk_management": ["severity", "owner", "due date", "waiver", "residual risk"],
}


def score_text(text: str) -> dict[str, dict[str, object]]:
    lower = text.lower()
    results = {}
    for dimension, terms in DIMENSIONS.items():
        hits = [term for term in terms if term in lower]
        score = round((len(hits) / len(terms)) * 5, 2)
        results[dimension] = {"score": score, "hits": hits, "missing": [term for term in terms if term not in hits]}
    return results


def completion_factor(text: str) -> tuple[float, dict[str, object]]:
    empty_fields = re.findall(r"^\s*-\s*[A-Za-z][A-Za-z /-]*:\s*$", text, flags=re.MULTILINE)
    empty_table_rows = re.findall(r"^\s*\|\s*(?:---\s*\|)+\s*$", text, flags=re.MULTILINE)
    unresolved_tokens = re.findall(r"\b(?:TODO|TBD|FIXME|PLACEHOLDER)\b|\{\{[^}]+\}\}", text, flags=re.IGNORECASE)
    empty_count = len(empty_fields) + len(empty_table_rows) + len(unresolved_tokens)
    if empty_count == 0:
        factor = 1.0
    elif empty_count < 10:
        factor = 0.8
    elif empty_count < 30:
        factor = 0.55
    else:
        factor = 0.3
    return factor, {
        "empty_fields": len(empty_fields),
        "empty_table_rows": len(empty_table_rows),
        "unresolved_tokens": len(unresolved_tokens),
        "completion_factor": factor,
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("target", help="Markdown file or architecture pack directory")
    parser.add_argument("--out", help="Optional JSON score output path")
    args = parser.parse_args()

    target = Path(args.target)
    files = [target] if target.is_file() else sorted(target.rglob("*.md"))
    text = "\n".join(path.read_text(encoding="utf-8") for path in files)
    results = score_text(text)
    raw_score = sum(item["score"] for item in results.values()) / len(results)
    factor, completion = completion_factor(text)
    overall = round(raw_score * factor, 2)
    payload = {
        "overall_score": overall,
        "raw_coverage_score": round(raw_score, 2),
        "scale": "0-5",
        "completion": completion,
        "dimensions": results,
        "files_scored": [str(p) for p in files],
    }

    if args.out:
        Path(args.out).write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(json.dumps(payload, indent=2))
    return 0 if overall >= 3.5 else 1


if __name__ == "__main__":
    raise SystemExit(main())
