#!/usr/bin/env python3
"""Generate a starter architecture pack from requirement text."""

from __future__ import annotations

import argparse
import json
import re
import shutil
from datetime import date
from pathlib import Path


BASE_TEMPLATES = [
    "architecture-intake.md",
    "architecture-vision.md",
    "solution-architecture-document.md",
    "nfr-catalog.md",
    "adr.md",
    "c4-diagram-pack.md",
]

KEYWORD_TEMPLATES = [
    (("azure", "entra", "vnet", "subscription"), ["azure-cloud-architecture.md", "well-architected-review.md"]),
    (("aws", "iam", "vpc", "account"), ["aws-cloud-architecture.md", "well-architected-review.md"]),
    (("gcp", "google cloud", "project", "workload identity"), ["gcp-cloud-architecture.md", "well-architected-review.md"]),
    (("cloud", "saas"), ["cloud-architecture.md", "production-readiness-review.md"]),
    (("on-prem", "on prem", "datacenter", "data center"), ["onprem-architecture.md", "infrastructure-architecture.md"]),
    (("vmware", "vsphere", "vcenter"), ["onprem-vmware-architecture.md"]),
    (("hybrid", "multi-cloud", "multicloud"), ["hybrid-architecture.md", "current-state-assessment.md", "target-state-architecture.md"]),
    (("kubernetes", "k8s", "aks", "eks", "gke"), ["kubernetes-platform-architecture.md", "deployment-architecture.md"]),
    (("api", "integration", "event", "batch", "webhook", "message"), ["integration-architecture.md"]),
    (("database", "data", "analytics", "retention", "migration"), ["data-architecture.md"]),
    (("security", "compliance", "privacy", "threat", "audit"), ["security-architecture.md", "architecture-governance-checklist.md"]),
    (("observability", "monitoring", "logging", "slo", "alert"), ["observability-architecture.md"]),
    (("backup", "restore", "disaster", "dr", "rpo", "rto"), ["backup-dr-architecture.md"]),
    (("draw.io", "drawio", ".drawio", "xml diagram"), ["drawio-architecture-diagram.md"]),
    (("final report", "executive report"), ["final-architecture-report.md"]),
    (("handover", "support"), ["architecture-handover.md"]),
]

COMPLIANCE_REFERENCES = {
    "iso27001": ("iso 27001", "iso/iec 27001", "isms"),
    "soc2": ("soc 2", "trust services"),
    "pci-dss": ("pci", "cardholder", "payment card"),
    "hipaa": ("hipaa", "ephi"),
    "gdpr": ("gdpr", "eu personal data"),
    "india-dpdp": ("dpdp", "india personal data"),
}


def slugify(value: str) -> str:
    value = re.sub(r"[^a-zA-Z0-9]+", "-", value.strip().lower()).strip("-")
    return value or "architecture-pack"


def select_templates(text: str) -> list[str]:
    selected = list(BASE_TEMPLATES)
    lower = text.lower()
    for keywords, templates in KEYWORD_TEMPLATES:
        if any(keyword in lower for keyword in keywords):
            selected.extend(templates)
    return sorted(set(selected))


def select_references(text: str) -> list[str]:
    lower = text.lower()
    refs = {"template-catalog.md", "production-grade-rules.md", "official-research-guide.md"}
    for name, keywords in COMPLIANCE_REFERENCES.items():
        if any(keyword in lower for keyword in keywords):
            refs.add("compliance-reference.md")
            refs.add(f"{name}-reference.md")
    if "azure" in lower:
        refs.add("azure-well-architected-reference.md")
        refs.add("cloud-reference.md")
    if "aws" in lower:
        refs.add("aws-well-architected-reference.md")
        refs.add("cloud-reference.md")
    if "gcp" in lower or "google cloud" in lower:
        refs.add("gcp-well-architected-reference.md")
        refs.add("cloud-reference.md")
    if "hybrid" in lower:
        refs.update({"hybrid-reference.md", "cloud-reference.md", "onprem-reference.md"})
    return sorted(refs)


def write_manifest(output_dir: Path, requirement_text: str, templates: list[str], references: list[str]) -> None:
    manifest = {
        "created": date.today().isoformat(),
        "requirement_summary": requirement_text[:500],
        "selected_templates": templates,
        "selected_references": references,
        "validation": [
            "Run scripts/validate_output.py against completed Markdown artifacts.",
            "Run scripts/validate_drawio_xml.py for .drawio/.xml diagrams.",
            "Run scripts/score_architecture_pack.py for readiness scoring.",
        ],
    }
    (output_dir / "pack-manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")

    research = [
        "sources:",
        "  - title: \"User-provided requirement\"",
        "    url: \"user-provided\"",
        f"    accessed: \"{date.today().isoformat()}\"",
        "    facts_used:",
        "      - \"Initial requirement text used for template selection.\"",
        "    influenced_outputs:",
    ]
    research.extend(f"      - \"{template}\"" for template in templates)
    research.extend(["assumptions:", "  - \"Official platform and compliance sources must be refreshed before final delivery.\"", "open_questions:", "  - \"Confirm platform, compliance scope, NFR targets, and production date.\""])
    (output_dir / "research-manifest.yaml").write_text("\n".join(research) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("requirement", help="Requirement text file or literal requirement text")
    parser.add_argument("--skill-dir", default=str(Path(__file__).resolve().parents[1]))
    parser.add_argument("--out", required=True, help="Output architecture pack directory")
    args = parser.parse_args()

    skill_dir = Path(args.skill_dir)
    req_path = Path(args.requirement)
    requirement_text = req_path.read_text(encoding="utf-8") if req_path.exists() else args.requirement
    templates = select_templates(requirement_text)
    references = select_references(requirement_text)

    output_dir = Path(args.out)
    docs_dir = output_dir / "docs"
    refs_dir = output_dir / "references-used"
    docs_dir.mkdir(parents=True, exist_ok=True)
    refs_dir.mkdir(parents=True, exist_ok=True)

    for template in templates:
        shutil.copy2(skill_dir / "assets" / "templates" / template, docs_dir / template)
    for ref in references:
        source = skill_dir / "references" / ref
        if source.exists():
            shutil.copy2(source, refs_dir / ref)

    write_manifest(output_dir, requirement_text, templates, references)
    print(f"Architecture pack generated: {output_dir}")
    print(f"Templates: {len(templates)}")
    print(f"References: {len(references)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
