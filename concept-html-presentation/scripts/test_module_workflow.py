#!/usr/bin/env python3
"""Tests for module manifest scaffolding and deck generation."""

from __future__ import annotations

import importlib.util
import json
import os
import sys
import unittest
import uuid
from pathlib import Path


SCRIPT_DIR = Path(__file__).resolve().parent


def load_script(name: str):
    script_path = SCRIPT_DIR / name
    spec = importlib.util.spec_from_file_location(script_path.stem, script_path)
    module = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


class ModuleWorkflowTests(unittest.TestCase):
    def make_root(self) -> Path:
        parent = Path(os.environ.get("CONCEPT_HTML_PRESENTATION_TEST_ROOT", Path.cwd() / "concept-html-presentation-tests"))
        parent.mkdir(parents=True, exist_ok=True)
        root = parent / f"module-case-{uuid.uuid4().hex}"
        root.mkdir(parents=True, exist_ok=True)
        return root

    def test_scaffold_creates_manifest_and_module_files(self):
        scaffold = load_script("create_artifact_scaffold.py")
        root = self.make_root()
        scaffold.build_scaffold(
            root,
            "Kubernetes",
            "Beginner / Architect",
            "1.0",
            True,
            ["Overview", "Architecture"],
        )

        manifest = json.loads((root / "manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(manifest["topic"], "Kubernetes")
        self.assertEqual([module["slug"] for module in manifest["modules"]], ["01-overview", "02-architecture"])
        self.assertTrue((root / "modules" / "01-overview" / "research.md").exists())
        self.assertTrue((root / "modules" / "01-overview" / "slides.md").exists())
        self.assertTrue((root / "modules" / "01-overview" / "diagrams.mmd").exists())
        self.assertTrue((root / "modules" / "01-overview" / "assessment.md").exists())

    def test_deck_generator_builds_reveal_deck_from_modules(self):
        scaffold = load_script("create_artifact_scaffold.py")
        generator = load_script("build_deck_from_modules.py")
        root = self.make_root()
        scaffold.build_scaffold(
            root,
            "Kubernetes",
            "Beginner / Architect",
            "1.0",
            True,
            ["Overview"],
        )
        module_dir = root / "modules" / "01-overview"
        (module_dir / "slides.md").write_text(
            """# Overview Slides

## Slide: Why Kubernetes Exists
Kubernetes standardizes deployment, scaling, and recovery for containerized applications.

- Declarative desired state
- Reconciliation loop
- Portable workload model
""",
            encoding="utf-8",
        )
        (module_dir / "diagrams.mmd").write_text(
            "flowchart TD\n  User[User] --> API[API Server]\n  API --> Node[Worker Node]\n",
            encoding="utf-8",
        )
        (module_dir / "assessment.md").write_text(
            """# Assessment

## Glossary
- Pod: Smallest deployable workload unit.
- Control Plane: Components that manage cluster state.

## Interview Questions
1. What problem does Kubernetes solve?
Answer: It manages containerized workloads.
""",
            encoding="utf-8",
        )

        output = generator.build_deck(root)
        html = output.read_text(encoding="utf-8")
        self.assertIn("Reveal.initialize", html)
        self.assertIn("Why Kubernetes Exists", html)
        self.assertIn("flowchart TD", html)
        self.assertIn("Pod", html)
        self.assertIn("What problem does Kubernetes solve?", html)


if __name__ == "__main__":
    unittest.main()
