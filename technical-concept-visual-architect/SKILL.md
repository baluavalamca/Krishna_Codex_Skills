---
name: technical-concept-visual-architect
description: Use when deeply explaining technical concepts, code, APIs, SDKs, classes, methods, functions, architecture patterns, cloud services, DevOps, security, AI agents, RAG, or production behavior from beginner to architect level. Use for detailed code walkthroughs, parameter and return-value analysis, visual storyboards, image prompt packs, practice tasks, code review tasks, and presentation-ready technical concept narratives. For PPTX, HTML, PDF, or polished deck output, coordinate with universal-presentation-architect, concept-ppt-deck, or concept-html-presentation instead of duplicating presentation generation.
---

# Technical Concept Visual Architect

Create accurate, deeply structured technical concept explanations with code/API detail, visual teaching flow, and production-readiness thinking. This skill owns technical understanding and explanation depth; presentation skills own final artifact generation and visual QA.

## Core Workflow

1. Classify the concept and requested output mode using `references/core-workflow.md`.
2. Research official or primary sources before explaining current APIs, SDKs, cloud services, AI tools, security, pricing, licensing, deprecations, or version-sensitive behavior.
3. For code, API, class, method, function, SDK, framework, or CLI concepts, apply `references/code-explanation-contract.md`.
4. For complex topics with independent research areas, use `references/multi-agent-research-workflow.md` before synthesis.
5. For visual outlines, slide storyboards, diagrams, or image prompts, use `references/visual-storyboard-system.md`.
6. For serious engineering topics, apply `references/production-readiness.md`.
7. For exercises, interview prep, or code review tasks, use `references/practice-and-review.md`.
8. When the user asks how to use the skill or wants prompt examples, load `references/user-guide.md`.

## Output Routing

- Direct explanation, walkthrough, checklist, visual storyboard, image prompts, practice tasks, or code review tasks: use this skill directly.
- Polished presentation structure, theme selection, audience flow, evidence presentation, or visual QA: coordinate with `universal-presentation-architect`.
- Editable PowerPoint output: coordinate with `concept-ppt-deck` or the Presentations skill after technical content is synthesized.
- HTML learning deck or staged browser presentation: coordinate with `concept-html-presentation`.

Do not duplicate the theme system from `universal-presentation-architect`. For presentation outputs, preserve its three premium themes: Claude-inspired extended color system, Blue Pencil liquid glass, and Dark liquid glass gradient.

## Research Rules

- Prefer official docs, official API references, source repositories, vendor docs, standards, and trusted engineering sources in that order.
- Do not invent methods, parameters, return types, limits, lifecycle behavior, or capabilities.
- Mention version or product context when behavior depends on version, runtime, region, tier, preview status, or configuration.
- If a fact is uncertain or documentation conflicts, say so and separate confirmed facts from inference.

## Synthesis Rules

- Explain first for beginners, then developers, designers, architects, and production/support teams.
- Keep one unified learning narrative; do not paste disconnected research notes.
- Preserve source context and assumptions.
- Convert dense material into clear structures: mental model, syntax, flow, tables, diagrams, examples, failure modes, and decision guidance.
- Keep examples source-grounded and relevant to the user's stack or requested language.

## Source Preservation

The original draft that shaped this skill is preserved at `references/source/SKILL_v2_original.md`. Do not load it by default; use it only when revising the skill or auditing source intent.
