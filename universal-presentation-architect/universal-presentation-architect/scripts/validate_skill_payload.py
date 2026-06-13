#!/usr/bin/env python3
"""Validate the Universal Presentation Architect skill support files."""

import json
import re
from pathlib import Path
import sys

REQUIRED_FILES = [
    "SKILL.md",
    "agents/openai.yaml",
    "skill-manifest.json",
    "references/01-presentation-types.md",
    "references/02-modular-learning-system.md",
    "references/core-workflow-rules.md",
    "references/03-theme-library.md",
    "references/theme-claude-inspired-extended-color-system.md",
    "references/theme-blue-pencil-liquid-glass.md",
    "references/theme-dark-liquid-glass-gradient.md",
    "references/04-visual-asset-system.md",
    "references/noto-emoji-asset-policy.md",
    "references/05-chart-dashboard-system.md",
    "references/06-finance-market-system.md",
    "references/07-technical-concept-framework.md",
    "references/08-non-technical-concept-framework.md",
    "references/09-html-slide-deck-system.md",
    "references/10-accessibility-eye-comfort.md",
    "references/11-slide-quality-checklist.md",
    "references/12-presenter-delivery-guide.md",
    "references/output-handoff.md",
    "references/source-and-citation-policy.md",
    "references/output-quality-contract.md",
    "references/user-guide.md",
    "references/presentation-engine-coordination.md",
    "templates/design-brief-template.md",
    "templates/slide-plan-template.md",
    "templates/speaker-notes-template.md",
    "templates/technical-module-template.md",
    "templates/non-technical-module-template.md",
    "templates/executive-briefing-template.md",
    "templates/finance-market-template.md",
    "templates/powerbi-dashboard-template.md",
    "templates/image-prompt-template.md",
    "templates/evidence-manifest-template.json",
    "templates/asset-metadata-template.json",
    "templates/html-single-file-template.md",
    "templates/html-production-folder-template.md",
    "automation/asset-generation-rules.md",
    "automation/batch-generation-rules.md",
    "automation/data-ingestion-rules.md",
    "automation/qa-check-rules.md",
    "automation/pptx-generation-rules.md",
    "automation/html-generation-rules.md",
    "automation/pdf-export-rules.md",
    "automation/no-fluff-output-rules.md",
    "examples/technical-learning-example.md",
    "examples/executive-briefing-example.md",
    "examples/dashboard-report-example.md",
    "examples/finance-market-example.md",
    "examples/html-slide-deck-example.md",
    "scripts/validate_design_brief.py",
    "scripts/validate_slide_plan.py",
    "scripts/validate_evidence_manifest.py",
    "scripts/validate_html_deck.py",
    "tests/fixtures/design-brief-sample.md",
    "tests/fixtures/slide-plan-sample.md",
    "tests/fixtures/evidence-manifest-sample.json",
    "tests/fixtures/html-deck-sample.html",
    "visual-assets/asset-catalog.md",
    "visual-assets/theme-tokens/premium-editorial.json",
    "visual-assets/icons-svg/source-badge.svg",
    "visual-assets/diagram-components/process-flow-card.svg",
    "visual-assets/dashboard-components/kpi-card.svg",
    "visual-assets/license-records/asset-source-log-template.csv",
]

REQUIRED_SKILL_TERMS = [
    "Presentation Design Brief Gate",
    "Research-First Rule",
    "QA Gate",
    "Bundled Resource Routing",
    "HTML Slide Deck Output Rules",
    "PowerPoint/PDF Output Rules",
    "Production Handoff Rules",
    "source-and-citation-policy.md",
    "output-quality-contract.md",
    "user-guide.md",
    "presentation-engine-coordination.md",
]

REQUIRED_POLICY_TERMS = {
    "references/source-and-citation-policy.md": [
        "Source Priority",
        "Freshness Rules",
        "Evidence Manifest",
    ],
    "references/output-handoff.md": [
        "PPTX",
        "PDF",
        "HTML",
        "Visual Assets",
        "Routing Matrix",
        "Fallback Decision Table",
        "presentations:Presentations",
        "frontend-slides",
    ],
    "references/output-quality-contract.md": [
        "Required Checks",
        "File-Specific Checks",
        "Final Response Contract",
        "Technical code samples appear only for technical concepts",
        "vary layout archetypes",
        "Downloaded emoji or icon assets",
    ],
    "references/07-technical-concept-framework.md": [
        "Technical Appendix Rule",
        "Technical Code Sample Rule",
        "Code Slide Standard",
        "Glossary Slide Standard",
        "Interview Q&A Slide Standard",
    ],
    "references/04-visual-asset-system.md": [
        "Vector Style Selection Rule",
        "Preferred slide archetypes",
        "Emoji Asset Rule",
        "Google Noto Emoji",
    ],
    "references/noto-emoji-asset-policy.md": [
        "Noto Emoji Asset Policy",
        "Download And Storage Rule",
        "Attribution Rule",
        "CC BY 4.0",
        "Apache License 2.0",
        "SIL Open Font License 1.1",
    ],
    "references/core-workflow-rules.md": [
        "Core Operating Principle",
        "Role Auto-Selection Rule",
        "Presentation Engine Coordination Rule",
        "Presentation Design Brief Gate",
        "Production Handoff Rules",
        "HTML Slide Deck Output Rules",
        "PowerPoint/PDF Output Rules",
        "QA Gate",
    ],
    "references/03-theme-library.md": [
        "Premium Extended Themes",
        "Claude-Inspired Extended Color System",
        "Blue Pencil Liquid Glass",
        "Dark Liquid Glass Gradient",
    ],
    "references/theme-claude-inspired-extended-color-system.md": [
        "Claude-Inspired Extended Color System Theme",
        "#C15F3C",
        "#F4F3EE",
        "#2B2926",
    ],
    "references/theme-blue-pencil-liquid-glass.md": [
        "Blue Pencil Liquid Glass",
        "#5B6CFF",
        "#040712",
        "#22D3EE",
    ],
    "references/theme-dark-liquid-glass-gradient.md": [
        "Dark Liquid Glass Gradient Theme",
        "#050507",
        "#7C4DFF",
        "#A8FF00",
    ],
    "references/09-html-slide-deck-system.md": [
        "Slide Visual Variety Rule",
        "HTML Code Sample Pattern",
        "Visual Archetype Components",
    ],
    "references/user-guide.md": [
        "Common Prompts",
        "Expected Flow",
        "Output Modes",
        "Technical Deck With Code Samples",
    ],
    "references/presentation-engine-coordination.md": [
        "Lead Role Selection",
        "Coordination With Other Skills",
        "HTML Deck Reference Pattern",
    ],
}

FRONTMATTER_RE = re.compile(r"^---\n(.*?)\n---", re.DOTALL)


def main() -> int:
    skill_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parents[1]
    missing = [rel for rel in REQUIRED_FILES if not (skill_dir / rel).exists()]
    if missing:
        print("Missing required files:")
        for rel in missing:
            print(f"- {rel}")
        return 1

    skill_text = (skill_dir / "SKILL.md").read_text(encoding="utf-8")
    frontmatter = FRONTMATTER_RE.match(skill_text)
    if not frontmatter:
        print("SKILL.md must start with YAML frontmatter.")
        return 1
    if "name: universal-presentation-architect" not in frontmatter.group(1):
        print("SKILL.md frontmatter must use name: universal-presentation-architect")
        return 1
    if "description: Use when" not in frontmatter.group(1):
        print("SKILL.md description must start with 'Use when'.")
        return 1

    missing_terms = [term for term in REQUIRED_SKILL_TERMS if term not in skill_text]
    if missing_terms:
        print("Missing required SKILL.md terms:")
        for term in missing_terms:
            print(f"- {term}")
        return 1

    openai_yaml = (skill_dir / "agents/openai.yaml").read_text(encoding="utf-8")
    if "$universal-presentation-architect" not in openai_yaml:
        print("agents/openai.yaml default_prompt must mention $universal-presentation-architect")
        return 1

    for rel, terms in REQUIRED_POLICY_TERMS.items():
        text = (skill_dir / rel).read_text(encoding="utf-8")
        absent = [term for term in terms if term not in text]
        if absent:
            print(f"{rel} is missing required terms: {', '.join(absent)}")
            return 1

    for rel in REQUIRED_FILES:
        path = skill_dir / rel
        if path.suffix in {".md", ".json", ".csv"} and path.stat().st_size == 0:
            print(f"Required file is empty: {rel}")
            return 1

    manifest = json.loads((skill_dir / "skill-manifest.json").read_text(encoding="utf-8"))
    if manifest.get("version") != "1.3.0":
        print("skill-manifest.json version must be 1.3.0")
        return 1
    for capability in (
        "source provenance",
        "output validation",
        "validation contract tests",
        "generated-output fixture validation",
        "reusable visual asset components",
    ):
        if capability not in manifest.get("supports", []):
            print(f"skill-manifest.json supports must include {capability!r}")
            return 1

    evidence_manifest = json.loads((skill_dir / "templates/evidence-manifest-template.json").read_text(encoding="utf-8"))
    required_evidence_keys = {
        "deck_title",
        "created_date",
        "research_required",
        "freshness_date",
        "sources",
        "assumptions",
        "limitations",
        "disclaimers",
    }
    missing_evidence_keys = required_evidence_keys - set(evidence_manifest)
    if missing_evidence_keys:
        print(
            "templates/evidence-manifest-template.json missing keys: "
            + ", ".join(sorted(missing_evidence_keys))
        )
        return 1
    source_template = evidence_manifest.get("sources", [{}])[0] if evidence_manifest.get("sources") else {}
    for key in ("title", "url_or_path", "source_type", "retrieved_date", "used_for_slides", "notes"):
        if key not in source_template:
            print(f"evidence manifest source template missing {key!r}")
            return 1

    token_data = json.loads(
        (skill_dir / "visual-assets/theme-tokens/premium-editorial.json").read_text(encoding="utf-8")
    )
    for key in ("colors", "typography", "spacing", "components"):
        if key not in token_data:
            print(f"premium-editorial.json missing {key!r}")
            return 1

    print("Universal Presentation Architect payload validation passed.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
