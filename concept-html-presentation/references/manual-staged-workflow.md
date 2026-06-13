# Manual Staged Workflow

Use this workflow when creating concept-to-HTML presentation artifacts in chat or as files. The goal is to prevent truncated output, weak research, skipped modules, and premature HTML generation.

## Artifact Order

Create these artifacts in order:

1. `00_project_brief.md`
2. `01_research.md`
3. `02_module_breakdown.md`
4. `03_learning_design.md`
5. `04_assessment_design.md`
6. `05_diagram_design.md`
7. `diagrams/*.mmd`
8. `html/index.html`
9. `07_review_report.md`
10. `08_revision_log.md`

For v2 module mode, also maintain:

```text
manifest.json
modules/<number>-<slug>/research.md
modules/<number>-<slug>/slides.md
modules/<number>-<slug>/diagrams.mmd
modules/<number>-<slug>/assessment.md
```

Each artifact should start with:

```text
Artifact Name: [file_name]
Artifact Type: Markdown | JSON | HTML | Mermaid
Stage: [stage_name]
Topic: [topic_name]
Version: [version_number]
```

## Stage Rules

- Generate one stage at a time for large topics.
- Do not generate slides, HTML, or interview questions during research.
- Do not generate HTML until research, module breakdown, learning design, assessment design, and diagram design are complete.
- Use official documentation, primary sources, or user-provided documents before writing technical claims.
- End each stage with `Next Artifact Needed: [next_file]`.

## Project Brief

Create `00_project_brief.md` before research when writing files:

```markdown
# Concept Presentation Project Brief

## Topic
[Topic name]

## Audience
[Fresher / Beginner / Intermediate / Architect / Mixed]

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
```

## Artifact Prompts

### Research

Generate only `01_research.md`. Include what the topic is, why it exists, history, problems solved, main concepts, inner concepts, dependencies, architecture notes, use cases, limitations, best practices, cost and ROI considerations, and official references checked.

### Module Breakdown

Generate only `02_module_breakdown.md` using the research. For each module include purpose, beginner explanation, inner concepts, dependencies, configuration notes, related modules, common mistakes, best practices, and limitations.

### Learning Design

Generate only `03_learning_design.md` using research and module breakdown. Include beginner-to-advanced roadmap, slide plan, one concept per slide, visual idea, interaction idea, speaker notes, summary slide plan, and quiz or practice slide plan.

### Assessment Design

Generate only `04_assessment_design.md` using module breakdown. For each module include at least 10 glossary terms and 20 interview questions: 5 beginner, 5 intermediate, 5 advanced, and 5 scenario-based. Each answer must include short answer, detailed explanation, real-world example, common mistake, and best practice.

### Diagram Design

Generate only `05_diagram_design.md` using the learning design. Prefer Mermaid. Include architecture, flow, roadmap, timeline when relevant, and module dependency diagrams. For each diagram include title, slide number, purpose, Mermaid code, and caption.

### HTML Prototype

Generate only `html/index.html` after prior stages are complete. Create a complete single-file Reveal.js deck with Mermaid diagrams, dark and light themes, responsive layout, code copy buttons, searchable glossary, interview accordions, hover effects, keyboard navigation, progress, reduced-motion support, and CDN-based prototype dependencies.

When module folders exist, run `scripts/build_deck_from_modules.py <artifact_dir>` first, then patch the generated deck for visual polish. Use `assets/reveal-single-file-template.html` as the starter only when creating a manual one-off deck without module folders.

### Review

Generate only `07_review_report.md`. Review missing modules, broken diagrams, theme issues, accessibility, performance, code quality, slide clarity, beginner friendliness, architect-level completeness, and export readiness. Provide pass/fail status, issues, exact fixes, and priority order.

Run `scripts/validate_artifacts.py <artifact_dir>`, `scripts/validate_mermaid_render.mjs <artifact_dir> --out <artifact_dir>/exports/images`, and, when Playwright is available, `scripts/validate_html_deck.mjs <artifact_dir>/html/index.html --out <artifact_dir>/exports/images`. Record the commands and results in `07_review_report.md`.

### Revision Log

Use this shape for `08_revision_log.md`:

```markdown
# Revision Log

## Version
[Version number]

## Date
[Date]

## Changed Files
- [file name]

## Issues Fixed
- [issue]

## Changes Made
- [change]

## Validation Result
Pass / Needs revision

## Next Step
[Next action]
```

## Future Automation Path

For production automation, move from manual Markdown artifacts to a structured pipeline with validated JSON state, Pydantic or Zod schemas, retry gates, Mermaid validation, Playwright render checks, and optional FastAPI or Vite integration. Keep manual mode as the v1 default.
