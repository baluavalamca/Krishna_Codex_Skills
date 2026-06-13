#!/usr/bin/env python3
"""Validate software-solution-architect template completeness."""

from __future__ import annotations

import sys
from pathlib import Path


REQUIRED_HEADINGS = [
    "## Document Metadata",
    "## Purpose and Audience",
    "## Input Contract",
    "## Output Contract",
    "## Requirement and Context Summary",
    "## Scope",
    "## Stakeholders and Concerns",
    "## Assumptions, Constraints, and Dependencies",
    "## Architecture Views and Diagrams",
    "## Template-Specific Content",
    "## Decisions and Rationale",
    "## Risks, Gaps, and Open Questions",
    "## Validation Checklist",
    "## Evidence and Source References",
    "## Signoff Criteria",
]

MIN_TEMPLATE_COUNT = 30

SPECIAL_TEMPLATE_TERMS = {
    "solution-architecture-document.md": [
        "Requirement-to-Architecture Traceability",
        "Quality Attribute Scenarios",
        "Interface Contracts",
        "Runtime Scenarios",
        "Deployment Environments",
        "Security and Trust Boundaries",
        "Acceptance Evidence",
    ],
    "well-architected-review.md": [
        "Provider-Specific Question Set",
        "Scoring",
        "Findings and Remediation",
        "Waiver/Acceptance",
        "Residual Risk",
    ],
    "drawio-architecture-diagram.md": [
        "draw.io XML",
        "Visual asset inventory",
        "validate_drawio_xml.py",
    ],
    "security-architecture.md": [
        "Threat Model",
        "Security Verification Mapping",
        "NIST SSDF",
        "OWASP ASVS",
        "Residual Risk",
    ],
    "nfr-catalog.md": [
        "Quality Scenario Catalog",
        "NFR Traceability",
        "Stimulus",
        "Measure/Target",
    ],
    "azure-cloud-architecture.md": ["Microsoft Entra ID", "VNet", "Azure Monitor", "Azure Policy"],
    "aws-cloud-architecture.md": ["AWS Organizations", "VPC", "IAM", "AWS Well-Architected"],
    "gcp-cloud-architecture.md": ["Organization", "projects", "Cloud Monitoring", "Google Cloud Architecture Framework"],
    "onprem-vmware-architecture.md": ["vCenter", "cluster", "HA", "DRS"],
    "kubernetes-platform-architecture.md": ["namespace", "RBAC", "network policies", "probes"],
}


def validate_template(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    errors: list[str] = []
    if not text.startswith("# "):
        errors.append("missing top-level title")
    for heading in REQUIRED_HEADINGS:
        if heading not in text:
            errors.append(f"missing heading: {heading}")
    if "- [ ]" not in text:
        errors.append("missing checklist items")
    if "Evidence" not in text or "Source" not in text:
        errors.append("missing evidence/source language")
    for term in SPECIAL_TEMPLATE_TERMS.get(path.name, []):
        if term not in text:
            errors.append(f"missing special template term: {term}")
    return errors


def main() -> int:
    root = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.cwd()
    template_dir = root / "assets" / "templates"
    if not template_dir.is_dir():
        print(f"ERROR: template directory not found: {template_dir}")
        return 2

    templates = sorted(template_dir.glob("*.md"))
    failures: dict[Path, list[str]] = {}
    for template in templates:
        errors = validate_template(template)
        if errors:
            failures[template] = errors

    if len(templates) < MIN_TEMPLATE_COUNT:
        failures[template_dir] = [f"expected at least {MIN_TEMPLATE_COUNT} templates, found {len(templates)}"]

    if failures:
        for path, errors in failures.items():
            print(f"ERROR: {path}")
            for error in errors:
                print(f"  - {error}")
        return 1

    print(f"Template validation passed: {len(templates)} templates")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
