#!/usr/bin/env python3
"""Unit tests for validate_artifacts.py."""

from __future__ import annotations

import importlib.util
import os
import json
import sys
import unittest
import uuid
from pathlib import Path


SCRIPT_PATH = Path(__file__).with_name("validate_artifacts.py")


def load_validator():
    spec = importlib.util.spec_from_file_location("validate_artifacts", SCRIPT_PATH)
    module = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


VALID_MARKDOWN = """Artifact Name: {name}
Artifact Type: Markdown
Stage: {stage}
Topic: Test Topic
Version: 1.0

# {stage}

## Purpose
Purpose text.

## Beginner Explanation
Beginner text.

## Inner Concepts
- Concept

## Dependencies
- Dependency

## Configuration Notes
- Config

## Related Modules
- Related

## Common Mistakes
- Mistake

## Best Practices
- Practice

## Limitations
- Limit

## Glossary
- Term 1: Definition
- Term 2: Definition
- Term 3: Definition
- Term 4: Definition
- Term 5: Definition
- Term 6: Definition
- Term 7: Definition
- Term 8: Definition
- Term 9: Definition
- Term 10: Definition

## Interview Questions
1. Beginner question?
2. Beginner question?
3. Beginner question?
4. Beginner question?
5. Beginner question?
6. Intermediate question?
7. Intermediate question?
8. Intermediate question?
9. Intermediate question?
10. Intermediate question?
11. Advanced question?
12. Advanced question?
13. Advanced question?
14. Advanced question?
15. Advanced question?
16. Scenario question?
17. Scenario question?
18. Scenario question?
19. Scenario question?
20. Scenario question?

```mermaid
flowchart TD
  A[Start] --> B[End]
```

Next Artifact Needed: next.md
"""


VALID_HTML = """<!doctype html>
<html lang="en">
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Deck</title>
<style>
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
</style>
</head>
<body data-prismjs-copy="Copy">
<button id="theme-toggle" aria-label="Toggle theme">Theme</button>
<input id="deck-search" type="search" aria-label="Search slides">
<input id="glossary-filter" type="search" aria-label="Search glossary">
<div class="progress"></div>
<div class="reveal"><div class="slides">
<section>
<h1>Title</h1>
<div class="mermaid">flowchart TD
A[Start] --> B[End]</div>
<pre data-toolbar-order="copy-to-clipboard"><code class="language-js">console.log("ok")</code></pre>
<details class="interview-accordion"><summary>Question</summary><p>Answer</p></details>
</section>
</div></div>
<script src="https://cdn.jsdelivr.net/npm/reveal.js/dist/reveal.js"></script>
<script src="https://cdn.jsdelivr.net/npm/reveal.js/plugin/search/search.js"></script>
<script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs/prism.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs/plugins/toolbar/prism-toolbar.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/prismjs/plugins/copy-to-clipboard/prism-copy-to-clipboard.min.js"></script>
<script>
Reveal.initialize({ controls: true, progress: true, keyboard: true, plugins: [ RevealSearch ] });
mermaid.initialize({ startOnLoad: false, securityLevel: "strict" });
mermaid.run();
document.addEventListener("keydown", function () {});
</script>
</body>
</html>
"""


class ValidateArtifactsTests(unittest.TestCase):
    def make_project(self) -> Path:
        parent = Path(os.environ.get("CONCEPT_HTML_PRESENTATION_TEST_ROOT", Path.cwd() / "concept-html-presentation-tests"))
        parent.mkdir(parents=True, exist_ok=True)
        root = parent / f"case-{uuid.uuid4().hex}"
        root.mkdir(parents=True, exist_ok=True)
        (root / "html").mkdir()
        (root / "modules" / "01-overview").mkdir(parents=True)
        manifest = {
            "workflow": "concept-html-presentation",
            "workflow_version": "2.0",
            "topic": "Test Topic",
            "audience": "Mixed",
            "version": "1.0",
            "stages": {"html": "pass"},
            "modules": [
                {
                    "id": 1,
                    "title": "Overview",
                    "slug": "01-overview",
                    "status": {"research": "pass", "slides": "pass", "diagrams": "pass", "assessment": "pass", "html": "pass"},
                    "files": {
                        "research": "modules/01-overview/research.md",
                        "slides": "modules/01-overview/slides.md",
                        "diagrams": "modules/01-overview/diagrams.mmd",
                        "assessment": "modules/01-overview/assessment.md",
                    },
                }
            ],
        }
        (root / "manifest.json").write_text(json.dumps(manifest), encoding="utf-8")
        (root / "modules" / "01-overview" / "research.md").write_text(
            VALID_MARKDOWN.format(name="research.md", stage="Module Research"),
            encoding="utf-8",
        )
        (root / "modules" / "01-overview" / "slides.md").write_text(
            VALID_MARKDOWN.format(name="slides.md", stage="Module Slides"),
            encoding="utf-8",
        )
        (root / "modules" / "01-overview" / "diagrams.mmd").write_text(
            "flowchart TD\n  A[Start] --> B[End]\n",
            encoding="utf-8",
        )
        (root / "modules" / "01-overview" / "assessment.md").write_text(
            VALID_MARKDOWN.format(name="assessment.md", stage="Module Assessment"),
            encoding="utf-8",
        )
        files = {
            "00_project_brief.md": ("Project Brief", "00_project_brief.md"),
            "01_research.md": ("Research", "01_research.md"),
            "02_module_breakdown.md": ("Module Breakdown", "02_module_breakdown.md"),
            "03_learning_design.md": ("Learning Design", "03_learning_design.md"),
            "04_assessment_design.md": ("Assessment Design", "04_assessment_design.md"),
            "05_diagram_design.md": ("Diagram Design", "05_diagram_design.md"),
            "07_review_report.md": ("Review", "07_review_report.md"),
            "08_revision_log.md": ("Revision Log", "08_revision_log.md"),
        }
        for path, (stage, name) in files.items():
            (root / path).write_text(VALID_MARKDOWN.format(name=name, stage=stage), encoding="utf-8")
        (root / "01_research.md").write_text(
            VALID_MARKDOWN.format(name="01_research.md", stage="Research")
            + "\n## Official References Checked\n- Reveal.js docs: https://revealjs.com/initialization/\n",
            encoding="utf-8",
        )
        (root / "html" / "index.html").write_text(VALID_HTML, encoding="utf-8")
        return root

    def test_complete_artifact_project_passes(self):
        validator = load_validator()
        result = validator.validate_project(self.make_project())
        self.assertFalse(result.errors, result.errors)

    def test_placeholder_content_fails(self):
        validator = load_validator()
        root = self.make_project()
        (root / "02_module_breakdown.md").write_text("Status: Not started\n", encoding="utf-8")
        result = validator.validate_project(root)
        self.assertTrue(any("placeholder" in item.lower() for item in result.errors))

    def test_missing_html_runtime_features_fail(self):
        validator = load_validator()
        root = self.make_project()
        (root / "html" / "index.html").write_text("<html><body>No deck</body></html>", encoding="utf-8")
        result = validator.validate_project(root)
        self.assertTrue(any("Reveal.initialize" in item for item in result.errors))

    def test_unknown_mermaid_diagram_type_fails(self):
        validator = load_validator()
        root = self.make_project()
        (root / "05_diagram_design.md").write_text(
            "```mermaid\nunknownDiagram\nA --> B\n```\n", encoding="utf-8"
        )
        result = validator.validate_project(root)
        self.assertTrue(any("Unsupported Mermaid" in item for item in result.errors))


if __name__ == "__main__":
    unittest.main()
