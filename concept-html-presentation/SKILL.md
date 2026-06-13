---
name: concept-html-presentation
description: Create research-first, beginner-friendly concept explainers and browser-based HTML slide decks. Use when Codex is asked to explain a technical or non-technical concept as staged learning artifacts, a concept roadmap, Mermaid diagrams, glossary or interview-prep material, a Reveal.js presentation, a single-file HTML deck, or a PPT-style browser presentation for freshers, students, engineers, or solution architects.
---

# Concept HTML Presentation

Use this skill to turn any concept into a staged, research-backed HTML presentation. Research first, teach like a professor, design like a modern HTML slide author, and only generate the final deck after the planning artifacts are complete.

## Workflow

1. Gather missing essentials only: topic, audience level, expected depth or duration, and whether the user wants manual artifacts only or a rendered HTML deck.
2. Research official documentation, primary sources, or user-provided documents before making technical claims, naming APIs, showing syntax, or recommending production patterns. Record source titles and URLs in the research artifact.
3. Use the manual staged workflow in `references/manual-staged-workflow.md` for the default v1 path.
4. Create or reuse an artifact folder. Use `scripts/create_artifact_scaffold.py` when the user wants files created before content generation. For large topics, pass module names with `--modules "Overview,Architecture,Security"`.
5. Generate artifacts in this order and do not skip gates:
   - `00_project_brief.md`
   - `01_research.md`
   - `02_module_breakdown.md`
   - `03_learning_design.md`
   - `04_assessment_design.md`
   - `05_diagram_design.md`
   - `html/index.html`
   - `07_review_report.md`
   - `08_revision_log.md`
6. For module-by-module execution, fill `modules/<number>-<slug>/research.md`, `slides.md`, `diagrams.mmd`, and `assessment.md`; update `manifest.json` statuses as each module passes.
7. Do not create `html/index.html` until research, module breakdown, learning design, assessment design, diagram design, and required module artifacts are present or have been generated in the current task.
8. Use `scripts/build_deck_from_modules.py <artifact_dir>` when module folders exist. Use `assets/reveal-single-file-template.html` only for manual single-file prototypes.
9. Use `references/html-deck-standards.md` before writing or reviewing the HTML deck.
10. Use `references/quality-gates.md` before final delivery or before calling a stage complete.
11. Run deterministic checks before delivery:
   - `python scripts/validate_artifacts.py <artifact_dir>`
   - `node scripts/validate_mermaid_render.mjs <artifact_dir> --out <artifact_dir>/exports/images`
   - `node scripts/validate_html_deck.mjs <artifact_dir>/html/index.html --out <artifact_dir>/exports/images`
   - `node scripts/export_reveal_deck.mjs <artifact_dir>/html/index.html --pdf <artifact_dir>/exports/pdf/deck.pdf` when PDF export is requested

## Script Rules

- `create_artifact_scaffold.py` creates the folder structure and placeholder staged files. It is safe before content generation.
- `create_artifact_scaffold.py --modules "A,B,C"` also creates `manifest.json` and `modules/<number>-<slug>/` work folders.
- `build_deck_from_modules.py` builds `html/index.html` from `manifest.json` and module `slides.md`, `diagrams.mmd`, and `assessment.md`.
- `validate_artifacts.py` checks required files, manifest/module files, placeholder removal, research citations, module coverage, Mermaid block shape, and required HTML features.
- `validate_mermaid_render.mjs` opens Mermaid in a browser and parses/renders diagram blocks from Markdown, `.mmd`, and HTML files.
- `validate_html_deck.mjs` uses Playwright when available to open the deck at desktop and mobile viewports, catch console/page errors, detect visible overflow, and save screenshots.
- `export_reveal_deck.mjs` uses Playwright to export a print-PDF view and a first-slide screenshot, and fails if a PDF is empty.
- If Node cannot resolve Playwright, set `NODE_PATH` to the bundled or project `node_modules` path before running the Node scripts.

## Module Workflow

- Use `manifest.json` as the resume point. Do not regenerate passed modules unless the user asks for revision or validation fails.
- Generate module artifacts independently so large topics can be paused and resumed.
- Keep one module's research, slides, diagrams, and assessment self-contained; cross-link related modules in `02_module_breakdown.md`.
- Generate the final deck from modules with `build_deck_from_modules.py`; then patch the HTML manually only for visual polish or interactions the generator cannot infer.
- Use `examples/kubernetes-mini` as the compact reference for expected folder shape and generated deck structure.

## Teaching Rules

- Explain for beginners first, then add architect-level depth through speaker notes, expandable details, or separate artifacts.
- Keep one idea per slide.
- Use simple English, clear analogies, and module-wise progression.
- Include module-wise glossary and interview preparation for technical frameworks, cloud services, programming concepts, architecture patterns, AI tools, and enterprise technologies.
- Prefer Mermaid diagrams for architecture, flow, sequence, timeline, roadmap, dependency, state, and mind-map visuals.
- Avoid complex raw SVG for technical diagrams unless the visual is very simple.

## HTML Deck Rules

- Use a single-file Reveal.js prototype for v1 unless the user explicitly asks for a Vite or multi-file project.
- Include light and dark themes, theme toggle, progress, table of contents or slide navigation, search, code copy buttons, glossary search, interview accordions, keyboard support, focus indicators, responsive layout, and reduced-motion support.
- Use eye-friendly contrast and restrained motion. Avoid pure black on pure white, overloaded animations, crowded slides, and tiny text.
- Keep CDN usage practical for prototypes. For production, note the upgrade path to Vite and local assets.
- Support PDF export through Reveal's print mode (`?print-pdf`) and Playwright/PDF rendering when requested.

## Quality Gate

Before final response, verify:

- official documentation, primary sources, or user-provided documents were checked for technical claims
- the artifact sequence was followed
- module breakdown includes purpose, inner concepts, dependencies, configuration notes, related modules, common mistakes, best practices, and limitations
- assessment content includes at least 10 glossary terms and 20 interview questions per module when required
- Mermaid diagrams have titles, captions, simple labels, and no overcrowding
- HTML includes Reveal.js initialization, Mermaid initialization and rendering, Prism copy support, theme toggle, search, accordions, keyboard navigation, progress, responsive styles, and reduced-motion CSS
- deck content is beginner-friendly, architect-useful, readable, accessible, and export-ready
- `validate_artifacts.py` passes
- `validate_mermaid_render.mjs` passes or any browser/runtime blocker is reported with the exact error
- `validate_html_deck.mjs` passes or any browser/runtime blocker is reported with the exact error
