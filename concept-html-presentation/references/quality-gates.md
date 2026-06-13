# Quality Gates

Apply these gates before moving to the next artifact and before final delivery.

## Gate 1: Research

Pass criteria:

- Topic summary exists.
- Why-it-exists section exists.
- History or evolution is included when relevant.
- Main concepts and inner concepts are listed.
- Use cases, limitations, and best practices are present.
- Cost, performance, security, or ROI considerations are included when relevant.
- Official documentation, primary sources, or user-provided documents are cited.

If this fails, regenerate only the missing research sections.

## Gate 2: Module Breakdown

Pass criteria:

- Each module has a purpose and beginner explanation.
- Inner concepts are listed.
- Dependencies and related modules are identified.
- Configuration notes are present when relevant.
- Common mistakes, best practices, and limitations are included.
- `manifest.json` exists when using module mode.
- Each planned module has `research.md`, `slides.md`, `diagrams.mmd`, and `assessment.md`.
- Module status fields are updated as work passes validation.

If this fails, regenerate only the affected modules.

## Gate 3: Learning Design

Pass criteria:

- Roadmap moves from beginner to intermediate to advanced to expert.
- Slide plan uses one concept per slide.
- Each slide has learning goal, visual idea, interaction idea, and speaker notes.
- Summary and practice or quiz slides are included.

If this fails, patch the slide plan without changing valid research.

## Gate 4: Assessment

Pass criteria for technical topics:

- Each module has at least 10 glossary terms.
- Each module has at least 20 interview questions.
- Questions include 5 beginner, 5 intermediate, 5 advanced, and 5 scenario-based items.
- Each answer includes short answer, detailed explanation, real-world example, common mistake, and best practice.

If this fails, regenerate only the failed module or missing question level.

## Gate 5: Diagrams

Pass criteria:

- Diagrams are Mermaid where possible.
- Each diagram has title, purpose, code, and caption.
- Labels are simple and readable.
- Diagrams match slide objectives.
- Complex diagrams are split instead of overcrowded.
- `scripts/validate_mermaid_render.mjs <artifact_dir> --out <artifact_dir>/exports/images` passes when Playwright is available.

If Mermaid syntax is likely broken, simplify the diagram and prefer `flowchart`, `sequenceDiagram`, `timeline`, `mindmap`, `stateDiagram`, or `erDiagram`.

## Gate 6: HTML

Pass criteria:

- Single-file HTML is complete and valid enough to open directly or through a static server.
- Reveal.js CSS and JS are included.
- `Reveal.initialize` is present.
- Mermaid is initialized and rendered.
- Prism code blocks and copy support are present when code exists.
- Theme toggle, search, accordions, keyboard navigation, and progress are present.
- Glossary and interview sections are searchable or filterable.
- Responsive layout and reduced-motion CSS are present.
- Text does not overlap, overflow, or become unreadable on mobile.
- `scripts/validate_artifacts.py <artifact_dir>` passes.
- `scripts/build_deck_from_modules.py <artifact_dir>` has been used when module folders exist, unless the user explicitly requested a hand-authored deck.
- `scripts/validate_html_deck.mjs <artifact_dir>/html/index.html --out <artifact_dir>/exports/images` passes when Playwright is available.

If this fails, patch only missing features or broken sections.

## Gate 7: Review

Pass criteria:

- No required module is missing.
- Beginner explanation is simple and accurate.
- Architect-level depth is available without crowding slides.
- Visual style is consistent in both themes.
- Accessibility and performance requirements are met.
- PDF export path is documented.

Final response should include artifact paths, validation performed, and unresolved issues if any.

## Gate 8: Export

Pass criteria when PDF or image export is requested:

- Reveal print mode works with `?print-pdf`.
- `scripts/export_reveal_deck.mjs <artifact_dir>/html/index.html --pdf <artifact_dir>/exports/pdf/deck.pdf` writes a PDF.
- The PDF file exists and is non-empty.
- Optional screenshots are written with `--screenshots <artifact_dir>/exports/images`.
- Exported output is created only after Gate 6 passes, unless the user explicitly asks for a rough draft.

If this fails, report the exact browser/runtime error and provide the validated HTML deck path as the fallback.
