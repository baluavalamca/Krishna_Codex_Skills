#!/usr/bin/env python3
"""Validate generated software architecture Markdown outputs.

This validator checks structure and evidence. It cannot prove the
architecture is correct, but it should reject shallow documents that only
contain broad keywords.
"""

from __future__ import annotations

import re
import sys
from dataclasses import dataclass
from pathlib import Path


COMMON_HEADINGS = [
    "Document Metadata",
    "Purpose and Audience",
    "Input Contract",
    "Output Contract",
    "Requirement and Context Summary",
    "Scope",
    "Stakeholders and Concerns",
    "Assumptions, Constraints, and Dependencies",
    "Architecture Views and Diagrams",
    "Template-Specific Content",
    "Decisions and Rationale",
    "Risks, Gaps, and Open Questions",
    "Validation Checklist",
    "Evidence and Source References",
    "Signoff Criteria",
]

UNRESOLVED_PATTERNS = [
    r"\bTODO\b",
    r"\bTBD\b",
    r"\bFIXME\b",
    r"\bPLACEHOLDER\b",
    r"\{\{[^}]+\}\}",
    r"\[(?:TBD|TODO|INSERT|PLACEHOLDER)[^\]]*\]",
    r"^\s*-\s*[A-Za-z][A-Za-z /-]*:\s*$",
    r"^\s*\|\s*(?:---\s*\|)+\s*$",
]


@dataclass(frozen=True)
class Profile:
    names: tuple[str, ...]
    required_terms: tuple[str, ...]
    required_tables: tuple[tuple[str, ...], ...] = ()


PROFILES = [
    Profile(
        names=("solution architecture", "solution-architecture", "sad"),
        required_terms=(
            "architecturally significant requirement",
            "requirement-to-architecture traceability",
            "quality attribute",
            "interface contract",
            "runtime scenario",
            "deployment environment",
            "trust boundary",
            "acceptance evidence",
            "observability",
            "backup",
            "disaster recovery",
        ),
        required_tables=(
            ("Requirement ID", "Architecture Response", "Decision/ADR", "Validation Evidence"),
            ("Quality Attribute", "Scenario/Stimulus", "Measure/Target", "Validation Method"),
            ("Interface", "Auth", "Payload/Schema", "Failure Handling", "Contract Test"),
        ),
    ),
    Profile(
        names=("well-architected", "well architected"),
        required_terms=(
            "provider-specific question",
            "pillar",
            "score",
            "severity",
            "likelihood",
            "impact",
            "owner",
            "due date",
            "remediation",
            "waiver",
            "residual risk",
        ),
        required_tables=(
            ("Provider", "Pillar", "Question/Control ID", "Evidence Required", "Score"),
            ("Finding ID", "Severity", "Remediation", "Owner", "Residual Risk"),
        ),
    ),
    Profile(
        names=("security architecture", "security-architecture"),
        required_terms=(
            "identity",
            "authorization",
            "secrets",
            "encryption",
            "trust boundary",
            "threat model",
            "abuse case",
            "residual risk",
            "secure sdlc",
            "nist ssdf",
            "owasp asvs",
        ),
        required_tables=(("Asset", "Actor", "Entry Point", "Threat/Abuse Case", "Mitigation", "Residual Risk"),),
    ),
    Profile(
        names=("non-functional", "nfr"),
        required_terms=("stimulus", "environment", "response", "measure/target", "priority", "owner", "validation method"),
        required_tables=(("NFR ID", "Quality Attribute", "Stimulus", "Response", "Measure/Target", "Validation Method"),),
    ),
    Profile(
        names=("architecture decision record", "adr"),
        required_terms=("status", "decision", "options considered", "rationale", "consequences", "evidence"),
    ),
    Profile(
        names=("c4", "diagram pack"),
        required_terms=("context", "container", "deployment", "title", "scope", "legend", "relationship", "boundary"),
    ),
]


def extract_sections(text: str) -> dict[str, str]:
    matches = list(re.finditer(r"^##\s+(.+?)\s*$", text, flags=re.MULTILINE))
    sections: dict[str, str] = {}
    for index, match in enumerate(matches):
        start = match.end()
        end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
        sections[match.group(1).strip()] = text[start:end].strip()
    return sections


def detect_profiles(path: Path, text: str) -> list[Profile]:
    haystack = f"{path.name}\n{text[:500]}".lower()
    return [profile for profile in PROFILES if any(name in haystack for name in profile.names)]


def has_table_header(text: str, headers: tuple[str, ...]) -> bool:
    for line in text.splitlines():
        if line.strip().startswith("|") and all(header.lower() in line.lower() for header in headers):
            return True
    return False


def section_has_real_content(body: str) -> bool:
    cleaned = []
    for line in body.splitlines():
        stripped = line.strip()
        if not stripped or stripped.startswith("|---") or stripped == "-":
            continue
        if re.match(r"^-\s*[A-Za-z][A-Za-z /-]*:\s*$", stripped):
            continue
        cleaned.append(stripped)
    return len(" ".join(cleaned)) >= 25


def validate_file(path: Path) -> list[str]:
    text = path.read_text(encoding="utf-8")
    lower = text.lower()
    errors: list[str] = []

    if not re.search(r"^#\s+\S+", text, flags=re.MULTILINE):
        errors.append("missing top-level document title")

    sections = extract_sections(text)
    for heading in COMMON_HEADINGS:
        if heading not in sections:
            errors.append(f"missing required section: {heading}")
        elif heading not in {"Validation Checklist", "Evidence and Source References"} and not section_has_real_content(sections[heading]):
            errors.append(f"section has no substantive content: {heading}")

    for pattern in UNRESOLVED_PATTERNS:
        if re.search(pattern, text, flags=re.IGNORECASE | re.MULTILINE):
            errors.append(f"contains unresolved marker matching {pattern}")

    if not re.search(r"https?://|user-provided|source document|official source|assumption", text, flags=re.IGNORECASE):
        errors.append("missing source link, user-provided evidence, official source, or explicit assumption")

    if "diagram" in lower:
        for concept in ["title", "scope", "legend", "relationship", "boundary"]:
            if concept not in lower:
                errors.append(f"diagram output missing concept: {concept}")

    if re.search(r"production|go-live|cloud|on-prem|hybrid|deployment|release", lower):
        for concept in ["security", "observability", "backup", "dr", "recovery", "runbook", "rollback"]:
            if concept not in lower:
                errors.append(f"production-related output missing concept: {concept}")

    for profile in detect_profiles(path, text):
        for term in profile.required_terms:
            if term.lower() not in lower:
                errors.append(f"{profile.names[0]} output missing required term: {term}")
        for headers in profile.required_tables:
            if not has_table_header(text, headers):
                errors.append(f"{profile.names[0]} output missing table with headers: {', '.join(headers)}")

    if "risk" in lower and not re.search(r"severity|likelihood|impact|owner|due date|accepted|waiver", lower):
        errors.append("risks are present but lack severity/ownership/acceptance structure")

    return errors


def iter_markdown(target: Path) -> list[Path]:
    if target.is_file():
        return [target]
    return sorted(p for p in target.rglob("*.md") if ".git" not in p.parts)


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: validate_output.py <markdown-file-or-folder>")
        return 2

    target = Path(sys.argv[1])
    files = iter_markdown(target)
    if not files:
        print(f"ERROR: no Markdown files found at {target}")
        return 2

    failures: dict[Path, list[str]] = {}
    for file in files:
        errors = validate_file(file)
        if errors:
            failures[file] = errors

    if failures:
        for path, errors in failures.items():
            print(f"ERROR: {path}")
            for error in errors:
                print(f"  - {error}")
        return 1

    print(f"Output validation passed: {len(files)} Markdown file(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
