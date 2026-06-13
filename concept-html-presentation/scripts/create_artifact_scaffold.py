#!/usr/bin/env python3
"""Create the artifact folder structure for a concept HTML presentation."""

from __future__ import annotations

import argparse
import json
import re
from datetime import date
from pathlib import Path


STAGE_FILES = {
    "01_research.md": "Research",
    "02_module_breakdown.md": "Module Breakdown",
    "03_learning_design.md": "Learning Design",
    "04_assessment_design.md": "Assessment Design",
    "05_diagram_design.md": "Diagram Design",
    "07_review_report.md": "Review",
    "08_revision_log.md": "Revision Log",
}

MODULE_FILES = {
    "research.md": "Module Research",
    "slides.md": "Module Slides",
    "diagrams.mmd": "Module Mermaid Diagrams",
    "assessment.md": "Module Assessment",
}


def normalize_topic(topic: str) -> str:
    return " ".join(topic.strip().split())


def slugify(value: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return slug or "module"


def metadata_header(name: str, artifact_type: str, stage: str, topic: str, version: str) -> str:
    return (
        f"Artifact Name: {name}\n"
        f"Artifact Type: {artifact_type}\n"
        f"Stage: {stage}\n"
        f"Topic: {topic}\n"
        f"Version: {version}\n\n"
    )


def write_if_missing(path: Path, content: str, overwrite: bool) -> bool:
    if path.exists() and not overwrite:
        return False
    path.write_text(content, encoding="utf-8", newline="\n")
    return True


def project_brief(topic: str, audience: str, version: str) -> str:
    return metadata_header("00_project_brief.md", "Markdown", "Project Brief", topic, version) + f"""# Concept Presentation Project Brief

## Topic
{topic}

## Audience
{audience}

## Goal
Explain the topic simply while keeping architect-level depth.

## Delivery Format
HTML presentation with optional PDF/PPT export.

## Design Requirements
- Dark and light theme
- Eye-friendly colors
- Fast loading
- Hover effects
- Code blocks
- Glossary
- Interview questions
- Infographics
- Mermaid diagrams

## Execution Mode
Manual staged chat mode.

## Output Artifacts
- 01_research.md
- 02_module_breakdown.md
- 03_learning_design.md
- 04_assessment_design.md
- 05_diagram_design.md
- html/index.html
- 07_review_report.md
"""


def stage_placeholder(name: str, stage: str, topic: str, version: str) -> str:
    return metadata_header(name, "Markdown", stage, topic, version) + f"""# {stage}

Status: Not started

Next step: Generate this artifact using the manual staged workflow.
"""


def html_placeholder(topic: str, version: str) -> str:
    return metadata_header("html/index.html", "HTML", "Single-File HTML Prototype", topic, version) + """<!--
Status: Not started

Generate this file only after 01_research.md, 02_module_breakdown.md,
03_learning_design.md, 04_assessment_design.md, and 05_diagram_design.md
are complete.
-->
"""


def module_placeholder(file_name: str, stage: str, topic: str, module_title: str, version: str) -> str:
    if file_name == "diagrams.mmd":
        return f"""%% Module: {module_title}
%% Topic: {topic}
%% Version: {version}
%% Status: Not started

flowchart TD
  A[{module_title}] --> B[Replace with researched diagram]
"""
    return metadata_header(file_name, "Markdown", stage, topic, version) + f"""# {module_title} - {stage}

Status: Not started

Next step: Generate this module artifact using the module workflow.
"""


def build_manifest(topic: str, audience: str, version: str, modules: list[str]) -> dict[str, object]:
    today = date.today().isoformat()
    module_entries = []
    for index, title in enumerate(modules, start=1):
        slug = f"{index:02d}-{slugify(title)}"
        module_entries.append(
            {
                "id": index,
                "title": title,
                "slug": slug,
                "status": {
                    "research": "pending",
                    "slides": "pending",
                    "diagrams": "pending",
                    "assessment": "pending",
                    "html": "pending",
                },
                "files": {
                    "research": f"modules/{slug}/research.md",
                    "slides": f"modules/{slug}/slides.md",
                    "diagrams": f"modules/{slug}/diagrams.mmd",
                    "assessment": f"modules/{slug}/assessment.md",
                },
            }
        )
    return {
        "workflow": "concept-html-presentation",
        "workflow_version": "2.0",
        "topic": topic,
        "audience": audience,
        "version": version,
        "created_on": today,
        "updated_on": today,
        "stages": {
            "project_brief": "pending",
            "research": "pending",
            "module_breakdown": "pending",
            "learning_design": "pending",
            "assessment_design": "pending",
            "diagram_design": "pending",
            "html": "pending",
            "review": "pending",
            "export": "pending",
        },
        "modules": module_entries,
    }


def build_scaffold(
    base_dir: Path,
    topic: str,
    audience: str,
    version: str,
    overwrite: bool,
    modules: list[str] | None = None,
) -> list[Path]:
    base_dir.mkdir(parents=True, exist_ok=True)
    (base_dir / "diagrams").mkdir(exist_ok=True)
    (base_dir / "html").mkdir(exist_ok=True)
    (base_dir / "modules").mkdir(exist_ok=True)
    (base_dir / "exports" / "pdf").mkdir(parents=True, exist_ok=True)
    (base_dir / "exports" / "ppt").mkdir(parents=True, exist_ok=True)
    (base_dir / "exports" / "images").mkdir(parents=True, exist_ok=True)

    changed: list[Path] = []
    files = {
        "00_project_brief.md": project_brief(topic, audience, version),
        **{
            name: stage_placeholder(name, stage, topic, version)
            for name, stage in STAGE_FILES.items()
        },
        "html/index.html": html_placeholder(topic, version),
    }

    for relative, content in files.items():
        path = base_dir / relative
        if write_if_missing(path, content, overwrite):
            changed.append(path)

    module_names = modules or []
    manifest_path = base_dir / "manifest.json"
    manifest = build_manifest(topic, audience, version, module_names)
    if write_if_missing(manifest_path, json.dumps(manifest, indent=2) + "\n", overwrite):
        changed.append(manifest_path)

    for module in manifest["modules"]:
        module_dir = base_dir / "modules" / module["slug"]
        module_dir.mkdir(parents=True, exist_ok=True)
        for file_name, stage in MODULE_FILES.items():
            path = module_dir / file_name
            content = module_placeholder(file_name, stage, topic, module["title"], version)
            if write_if_missing(path, content, overwrite):
                changed.append(path)
    return changed


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Create concept presentation artifact folders and seed files."
    )
    parser.add_argument("topic", help="Concept or topic name")
    parser.add_argument(
        "--out",
        default="concept-artifacts",
        help="Output artifact directory. Defaults to ./concept-artifacts",
    )
    parser.add_argument(
        "--audience",
        default="Fresher / Beginner / Intermediate / Architect / Mixed",
        help="Audience label to place in 00_project_brief.md",
    )
    parser.add_argument("--version", default="1.0", help="Artifact version label")
    parser.add_argument(
        "--overwrite",
        action="store_true",
        help="Overwrite existing scaffold files. Directories are always preserved.",
    )
    parser.add_argument(
        "--modules",
        default="",
        help="Comma-separated module names to create under ./modules and manifest.json.",
    )
    args = parser.parse_args()

    topic = normalize_topic(args.topic)
    if not topic:
        parser.error("topic cannot be empty")

    out_dir = Path(args.out).expanduser().resolve()
    modules = [item.strip() for item in args.modules.split(",") if item.strip()]
    changed = build_scaffold(out_dir, topic, args.audience, args.version, args.overwrite, modules)

    print(f"Artifact scaffold: {out_dir}")
    print(f"Topic: {topic}")
    print(f"Date: {date.today().isoformat()}")
    print(f"Files written: {len(changed)}")
    for path in changed:
        print(f"- {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
