#!/usr/bin/env python3
"""Validate concept-html-presentation staged artifacts."""

from __future__ import annotations

import argparse
import html
import json
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path


REQUIRED_FILES = [
    "manifest.json",
    "00_project_brief.md",
    "01_research.md",
    "02_module_breakdown.md",
    "03_learning_design.md",
    "04_assessment_design.md",
    "05_diagram_design.md",
    "html/index.html",
    "07_review_report.md",
    "08_revision_log.md",
]

PLACEHOLDER_MARKERS = [
    "Status: Not started",
    "Generate this artifact",
    "Generate this file only",
    "[Topic name]",
    "[next_file]",
]

MODULE_REQUIRED_SECTIONS = [
    "purpose",
    "inner concepts",
    "dependencies",
    "configuration notes",
    "related modules",
    "common mistakes",
    "best practices",
    "limitations",
]

HTML_FEATURE_CHECKS = [
    ("Reveal.initialize", r"Reveal\.initialize"),
    ("Reveal slide container", r'class=["\'][^"\']*\breveal\b[^"\']*["\']'),
    ("Reveal slides wrapper", r'class=["\'][^"\']*\bslides\b[^"\']*["\']'),
    ("Mermaid initialization", r"mermaid\.initialize"),
    ("Mermaid rendering", r"mermaid\.(run|init)\s*\("),
    ("Prism runtime", r"\bPrism\b|prism\.js|prismjs"),
    ("Prism copy support", r"copy-to-clipboard|data-prismjs-copy|copy-to-clipboard-button"),
    ("Theme toggle", r"theme-toggle|data-theme|toggleTheme"),
    ("Search control", r"type=[\"']search[\"']|RevealSearch|deck-search"),
    ("Glossary search/filter", r"glossary-(search|filter)|data-glossary"),
    ("Interview accordion", r"<details\b|accordion|aria-expanded"),
    ("Keyboard navigation", r"keyboard\s*:|keydown|Reveal\.configure\(\s*\{[^}]*keyboard"),
    ("Progress indicator", r"progress\s*:|class=[\"'][^\"']*\bprogress\b"),
    ("Responsive viewport", r"<meta[^>]+name=[\"']viewport[\"']"),
    ("Reduced motion CSS", r"prefers-reduced-motion"),
]

SUPPORTED_MERMAID_STARTS = {
    "flowchart",
    "graph",
    "sequenceDiagram",
    "classDiagram",
    "stateDiagram",
    "stateDiagram-v2",
    "erDiagram",
    "journey",
    "gantt",
    "pie",
    "gitGraph",
    "mindmap",
    "timeline",
    "quadrantChart",
    "requirementDiagram",
    "c4Context",
    "block-beta",
    "packet-beta",
    "architecture-beta",
    "xychart-beta",
    "sankey-beta",
}


@dataclass
class ValidationResult:
    errors: list[str] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)

    @property
    def ok(self) -> bool:
        return not self.errors

    def add_error(self, message: str) -> None:
        self.errors.append(message)

    def add_warning(self, message: str) -> None:
        self.warnings.append(message)

    def to_dict(self) -> dict[str, object]:
        return {"ok": self.ok, "errors": self.errors, "warnings": self.warnings}


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8", errors="replace")


def has_heading(text: str, heading: str) -> bool:
    pattern = rf"(?im)^#+\s+{re.escape(heading)}\b"
    return bool(re.search(pattern, text))


def has_any(text: str, needles: list[str]) -> bool:
    lower = text.lower()
    return any(needle.lower() in lower for needle in needles)


def check_required_files(root: Path, result: ValidationResult) -> None:
    for relative in REQUIRED_FILES:
        path = root / relative
        if not path.exists():
            result.add_error(f"Missing required artifact: {relative}")
        elif path.is_file() and path.stat().st_size == 0:
                result.add_error(f"Required artifact is empty: {relative}")


def load_manifest(root: Path, result: ValidationResult) -> dict[str, object] | None:
    path = root / "manifest.json"
    if not path.exists():
        return None
    try:
        manifest = json.loads(read_text(path))
    except json.JSONDecodeError as error:
        result.add_error(f"manifest.json is not valid JSON: {error}")
        return None
    if manifest.get("workflow") != "concept-html-presentation":
        result.add_error("manifest.json workflow must be concept-html-presentation")
    if not manifest.get("topic"):
        result.add_error("manifest.json missing topic")
    modules = manifest.get("modules")
    if not isinstance(modules, list) or not modules:
        result.add_error("manifest.json must include at least one module")
    return manifest


def check_manifest_modules(root: Path, result: ValidationResult) -> None:
    manifest = load_manifest(root, result)
    if not manifest:
        return
    stages = manifest.get("stages", {})
    if isinstance(stages, dict):
        pending = [name for name, status in stages.items() if status == "pending"]
        if pending:
            result.add_warning(f"Manifest has pending top-level stages: {', '.join(pending)}")
    for module in manifest.get("modules", []):
        if not isinstance(module, dict):
            result.add_error("manifest.json contains a non-object module entry")
            continue
        title = module.get("title", "Untitled")
        files = module.get("files")
        if not isinstance(files, dict):
            result.add_error(f"Module missing files map: {title}")
            continue
        for key in ["research", "slides", "diagrams", "assessment"]:
            relative = files.get(key)
            if not relative:
                result.add_error(f"Module {title} missing {key} file path")
                continue
            path = root / str(relative)
            if not path.exists():
                result.add_error(f"Module {title} missing {key} file: {relative}")
            elif path.stat().st_size == 0:
                result.add_error(f"Module {title} has empty {key} file: {relative}")
            else:
                text = read_text(path)
                if "Status: Not started" in text:
                    result.add_error(f"Module {title} still contains placeholder content: {relative}")
        status = module.get("status", {})
        if isinstance(status, dict):
            pending = [name for name, value in status.items() if value == "pending"]
            if pending:
                result.add_warning(f"Module {title} has pending statuses: {', '.join(pending)}")


def check_placeholders(root: Path, result: ValidationResult) -> None:
    for relative in REQUIRED_FILES:
        path = root / relative
        if not path.exists() or not path.is_file():
            continue
        text = read_text(path)
        for marker in PLACEHOLDER_MARKERS:
            if marker in text:
                result.add_error(f"Artifact still contains placeholder content: {relative} ({marker})")
                break


def check_research(root: Path, result: ValidationResult) -> None:
    path = root / "01_research.md"
    if not path.exists():
        return
    text = read_text(path)
    expected = [
        "why",
        "concept",
        "use case",
        "limitation",
        "best practice",
    ]
    for word in expected:
        if word not in text.lower():
            result.add_warning(f"Research may be thin; missing expected term: {word}")
    if not re.search(r"https?://", text):
        result.add_error("Research must cite official documentation, primary sources, or user documents with URLs/paths.")
    if not has_any(text, ["official", "primary source", "documentation", "user-provided", "reference"]):
        result.add_error("Research must state what official documentation, primary sources, or user-provided documents were checked.")


def check_module_breakdown(root: Path, result: ValidationResult) -> None:
    path = root / "02_module_breakdown.md"
    if not path.exists():
        return
    text = read_text(path)
    for section in MODULE_REQUIRED_SECTIONS:
        if section not in text.lower():
            result.add_error(f"Module breakdown missing required coverage: {section}")


def check_assessment(root: Path, result: ValidationResult) -> None:
    path = root / "04_assessment_design.md"
    if not path.exists():
        return
    text = read_text(path)
    glossary_count = len(re.findall(r"(?m)^\s*[-*]\s+[^:\n]{2,80}:\s+\S+", text))
    question_count = len(re.findall(r"(?m)^\s*(?:\d+\.|[-*])\s+.*\?", text))
    if glossary_count < 10:
        result.add_warning(f"Assessment has fewer than 10 glossary-style terms detected: {glossary_count}")
    if question_count < 20:
        result.add_warning(f"Assessment has fewer than 20 interview questions detected: {question_count}")


def extract_mermaid_blocks(text: str) -> list[str]:
    blocks = re.findall(r"```mermaid\s+([\s\S]*?)```", text, flags=re.IGNORECASE)
    html_blocks = re.findall(
        r"<(?:div|pre|code)[^>]+class=[\"'][^\"']*\bmermaid\b[^\"']*[\"'][^>]*>([\s\S]*?)</(?:div|pre|code)>",
        text,
        flags=re.IGNORECASE,
    )
    return [html.unescape(block).strip() for block in blocks + html_blocks if block.strip()]


def first_significant_line(block: str) -> str:
    for raw_line in block.splitlines():
        line = raw_line.strip()
        if line and not line.startswith("%%"):
            return line
    return ""


def check_mermaid(root: Path, result: ValidationResult) -> None:
    mermaid_blocks: list[tuple[str, str]] = []
    for path in root.rglob("*"):
        if path.is_file() and path.suffix.lower() in {".md", ".html", ".mmd"}:
            relative = str(path.relative_to(root))
            text = read_text(path)
            if path.suffix.lower() == ".mmd":
                mermaid_blocks.append((relative, text.strip()))
            else:
                mermaid_blocks.extend((relative, block) for block in extract_mermaid_blocks(text))

    if not mermaid_blocks:
        result.add_warning("No Mermaid diagrams detected.")
        return

    for relative, block in mermaid_blocks:
        first = first_significant_line(block)
        if not first:
            result.add_error(f"Empty Mermaid diagram block in {relative}")
            continue
        start = first.split()[0]
        if start not in SUPPORTED_MERMAID_STARTS:
            result.add_error(f"Unsupported Mermaid diagram type in {relative}: {start}")
        if len(block.splitlines()) > 60:
            result.add_warning(f"Large Mermaid diagram may be overcrowded: {relative}")


def check_html(root: Path, result: ValidationResult) -> None:
    path = root / "html" / "index.html"
    if not path.exists():
        return
    text = read_text(path)
    for label, pattern in HTML_FEATURE_CHECKS:
        present = bool(re.search(pattern, text, flags=re.IGNORECASE | re.DOTALL))
        if not present:
            result.add_error(f"HTML deck missing required feature: {label}")


def validate_project(root: Path | str) -> ValidationResult:
    root = Path(root).resolve()
    result = ValidationResult()
    if not root.exists():
        result.add_error(f"Artifact directory does not exist: {root}")
        return result
    if not root.is_dir():
        result.add_error(f"Artifact path is not a directory: {root}")
        return result
    check_required_files(root, result)
    check_manifest_modules(root, result)
    check_placeholders(root, result)
    check_research(root, result)
    check_module_breakdown(root, result)
    check_assessment(root, result)
    check_mermaid(root, result)
    check_html(root, result)
    return result


def print_text(result: ValidationResult) -> None:
    status = "PASS" if result.ok else "FAIL"
    print(f"Validation: {status}")
    if result.errors:
        print("\nErrors:")
        for item in result.errors:
            print(f"- {item}")
    if result.warnings:
        print("\nWarnings:")
        for item in result.warnings:
            print(f"- {item}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate concept HTML presentation artifacts.")
    parser.add_argument("artifact_dir", help="Artifact directory containing staged files")
    parser.add_argument("--json", action="store_true", help="Print machine-readable JSON")
    args = parser.parse_args()

    result = validate_project(args.artifact_dir)
    if args.json:
        print(json.dumps(result.to_dict(), indent=2))
    else:
        print_text(result)
    return 0 if result.ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
