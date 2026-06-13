---
name: dynamic-whiteboard-concept-presenter
description: Use when turning a user-selected concept into a fresher-friendly whiteboard or greenboard slide plan, per-slide image prompts, sequential image generation workflow, visual QA, or presentation export handoff.
---

# Dynamic Whiteboard Concept Presenter

Create board-style concept presentations that teach like a lecturer and reason like a solution architect. The skill owns concept understanding, slide planning, per-slide image prompts, image generation, fallback diagrams, and final artifact creation.

## Core Workflow

1. Understand the concept before producing visuals.
2. Research official sources first for APIs, SDKs, cloud services, AI tools, security, pricing, licensing, versions, deprecations, or current product behavior.
3. Create the slide plan before image prompts.
4. Create one image prompt per slide.
5. Generate images one by one by default; when the user explicitly asks for multi-agent or parallel image generation, parallelize prompt/fallback work and use controlled image concurrency.
6. Review each generated image for readability, correctness, spacing, and hallucinated UI/text.
7. Regenerate once if needed; if still weak, use Mermaid or HTML fallback.
8. If this skill is explicitly invoked with only a concept name, treat it as a request for a complete whiteboard presentation artifact.
9. If the user asked to generate, create, build, export, or produce a PPT/presentation/deck/carousel, create the actual artifact. Do not stop at a Markdown plan.

## Load References

- For the deterministic node workflow and output contracts, read `references/workflow.md`.
- For multi-agent orchestration, parallel execution, concurrency limits, and implementation guidance, read `references/orchestration.md`.
- For slide sequencing, audience routing, and board-style rules, read `references/slide-system.md`.
- For image prompt construction and fallback patterns, read `references/prompt-templates.md`.
- For QA gates and acceptance checks, read `references/validation.md`.
- When the user asks how to use the skill, read `references/user-guide.md`.

## Defaults

- Audience: fresher/student.
- Visual style: clean whiteboard infographic.
- Greenboard: use only for intro, recap, formula-heavy, or professor-style slides.
- Depth: small concepts get 5-7 slides, medium concepts get 8-12 slides, complex concepts are split module by module. If the user asks for a complete board presentation, default to 16 slides.
- Visual generation: lazy and sequential, one slide at a time.
- Multi-agent execution: parallelize research, teaching layers, prompt generation, fallback diagrams, and exports; keep routing, fact merge, final slide-plan merge, image generation, and image QA controlled or sequential.
- Presentation export: when the user asks for image-only slides, create a 16:9 deck where each slide contains only a full-slide board image; put detailed explanations, instructions, interview Q&A, advantages, disadvantages, thresholds, limitations, and drawbacks in `.mdf` files, not as text boxes in the deck.
- Concept-name-only mode: if this skill is explicitly invoked and the user provides only a concept/topic name, default to a complete 16-slide image-only whiteboard PowerPoint plus `.mdf` notes.
- Artifact mode: if the user's request includes words like "generate", "create", "build", "make", "export", "PPT", "PowerPoint", "presentation", "deck", "images", or "slides", or if concept-name-only mode applies, produce real files. A `.md` or `.mdf` plan alone is incomplete unless the user explicitly asked for plan-only output.

## Required Output Shape

For each concept, produce:

1. Concept understanding summary.
2. Slide-by-slide teaching plan.
3. Image prompt for each slide.
4. Mermaid or HTML fallback for each slide.
5. Sequential image generation status.
6. Generated image files or explicit fallback visuals.
7. Final artifact path when requested: PPT, PDF, HTML deck, or carousel.

Keep each slide focused on one idea. Avoid fake APIs, fake dashboards, unsupported vendor UI, tiny text, crowded boards, and decorative visuals that do not teach.

## Stop Rules

Do not stop after only producing Markdown when the user requested images or a presentation. The minimum completed artifact package is:

- `.mdf` explanation/notes files.
- 16:9 whiteboard/greenboard image files, unless tool access is unavailable.
- Image-only PPTX when PPT/PowerPoint/deck/presentation is requested.
- Validation notes with file paths.

If image generation or PPT creation tools are unavailable in the current window, state the blocker plainly and create the image prompts plus a runnable artifact-generation script instead of pretending the artifact was produced.

When this skill is explicitly invoked with only a concept name, do not ask whether the user wants a PPT. Assume the user wants the full default artifact package.
