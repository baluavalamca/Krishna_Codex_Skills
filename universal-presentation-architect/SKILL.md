---
name: universal-presentation-architect
description: Use when creating, improving, reviewing, or converting presentation deliverables such as PPTX, PDF decks, HTML slide decks, learning modules, executive briefings, dashboard reports, finance decks, or visual asset plans.
---

# Universal Presentation Architect Skill

## Purpose
Create production-grade presentations for technical and non-technical topics using a research-first, design-first, audience-aware, theme-aware, evidence-aware, and output-aware workflow.

This `SKILL.md` is the lean router. Load only the reference files required by the user's request.

## Core Workflow
1. Classify the request: audience, intent, output type, depth, technical/non-technical, research need, and visual/data needs.
2. Select the best lead role and presentation style. For detailed role logic, load `references/core-workflow-rules.md` or `references/presentation-engine-coordination.md`.
3. Load only the necessary reference files from the routing map below.
4. For serious or production decks, create a Presentation Design Brief before building the deck.
5. Generate the requested artifact or improvement in the strongest available format.
6. Validate with the relevant script, browser/render check, evidence check, or output contract before final delivery.

## Bundled Resource Routing
Load only what the request needs:

- Core operating rules, role selection, request classification, design brief gate, batching, graceful fallback, and supported output modes: `references/core-workflow-rules.md`
- Presentation type selection: `references/01-presentation-types.md`
- Broad topic/module strategy: `references/02-modular-learning-system.md`
- Theme selection and visual direction: `references/03-theme-library.md`
- Claude-style warm gray theme: `references/theme-claude-inspired-extended-color-system.md`
- Blue Pencil liquid glass theme: `references/theme-blue-pencil-liquid-glass.md`
- Dark liquid glass gradient theme: `references/theme-dark-liquid-glass-gradient.md`
- Asset reuse, prompts, vector styles, and licensing: `references/04-visual-asset-system.md`
- Noto Emoji static/animated asset usage, download, storage, and attribution policy: `references/noto-emoji-asset-policy.md`
- Charts, dashboards, and KPI reports: `references/05-chart-dashboard-system.md`
- Finance, market, and stock decks: `references/06-finance-market-system.md`
- Technical concept decks, glossary, interview Q&A, and conditional code samples: `references/07-technical-concept-framework.md`
- Non-technical or kids learning decks: `references/08-non-technical-concept-framework.md`
- HTML slide decks, controls, narration, fullscreen, responsive behavior, code sample styling, and visual variety: `references/09-html-slide-deck-system.md`
- Accessibility and eye comfort: `references/10-accessibility-eye-comfort.md`
- Slide-level QA checklist: `references/11-slide-quality-checklist.md`
- Presenter delivery and speaker notes: `references/12-presenter-delivery-guide.md`
- Production handoff to PPTX/PDF/HTML tools and exact skill/tool routing: `references/output-handoff.md`
- Source freshness, citations, official-source policy, and evidence manifest rules: `references/source-and-citation-policy.md`
- Generated-output acceptance checks: `references/output-quality-contract.md`
- Repeatable user prompts and examples: `references/user-guide.md`
- Presentation-engine coordination and Agentic Harness reference pattern: `references/presentation-engine-coordination.md`

Use `templates/` for design briefs, slide plans, speaker notes, HTML structures, dashboards, finance decks, evidence manifests, and asset metadata.

Use `automation/` for stricter generation, batching, QA, export, data, HTML, PPTX, PDF, and no-fluff output rules.

## Research-First Rule
Use `references/source-and-citation-policy.md` when a topic involves APIs, SDKs, cloud, AI agents, MCP, security, architecture, pricing, licensing, current product behavior, finance, regulations, medicine, law, or any claim that may be outdated. Prefer official/vendor/standards sources and label preview, beta, experimental, development, deprecated, or concept-note content.

## Presentation Design Brief Gate
For production decks, create a Presentation Design Brief before writing slides when alignment is needed. Use `templates/design-brief-template.md` and `references/core-workflow-rules.md`. For small requests, a brief and outline may be combined.

## Presentation Engine Coordination Rule
When this skill is combined with another skill, the other skill owns domain correctness and Universal Presentation Architect owns the presentation layer: audience framing, story flow, theme, layout, source presentation, speaker/narration experience, and final validation. Load `references/presentation-engine-coordination.md`.

## Technical Concept Rules
For technical concept decks, load `references/07-technical-concept-framework.md`.

Include glossary and interview Q&A appendix slides by default unless the user asks for a very short deck or opts out.

Add code/config samples only when user input, attached files, APIs, SDKs, CLI/config references, or official docs make implementation detail useful. Do not add decorative code blocks to non-technical or strategy-only decks.

## Slide Visual Variety Rules
For multi-slide decks, avoid repeating the same card-grid layout. Load `references/04-visual-asset-system.md` and `references/09-html-slide-deck-system.md` to choose concept-specific vectors and layout archetypes such as problem maps, architecture stacks, boundary maps, trace paths, scorecards, decision matrices, roadmaps, glossary boards, Q&A boards, and code-sample panels.

## Production Handoff Rules
When the user asks for a real file, route to the strongest available workflow rather than stopping at text:

- PPTX: use `references/output-handoff.md` and `automation/pptx-generation-rules.md`.
- PDF: export from validated PPTX or validated HTML using `automation/pdf-export-rules.md`.
- HTML: use `references/09-html-slide-deck-system.md`, `automation/html-generation-rules.md`, and `references/output-handoff.md`.
- Images/assets: reuse `visual-assets/` first; generate only what is needed and record source/license metadata.

## HTML Slide Deck Output Rules
For HTML slides, interactive slides, web presentations, or browser-based decks, load `references/09-html-slide-deck-system.md`, `automation/html-generation-rules.md`, and `references/output-handoff.md`.

When suitable, reuse the Agentic Harness deck interaction pattern from `generated-docs/agentic-harness-html-deck/index.html`: architect-level concept coverage, official-source content, liquid/gloss styling, right-side controls, fullscreen/presentation fallback, voice read-out, overview tiles, keyboard shortcuts, responsive behavior, and browser compatibility fallbacks.

## PowerPoint/PDF Output Rules
For PPTX/PDF, load `automation/pptx-generation-rules.md`, `automation/pdf-export-rules.md`, `references/output-handoff.md`, and `references/output-quality-contract.md`.

## QA Gate
Before final delivery, apply `references/output-quality-contract.md` and the relevant validator or render/browser check. Report only validation that was actually performed.

## No-Fluff Output Rule
Deliver the requested artifact or concise implementation summary. Keep examples, long guidelines, style systems, and usage instructions in the referenced files instead of expanding this main file.

## Supported Output Modes
Design brief, slide outline, full slide content, speaker notes, PPTX, PDF, HTML slide deck, visual asset plan, image prompts, and complete reusable deck systems.
