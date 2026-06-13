---
name: concept-deck-professor
description: Create Gamma-style polished educational PowerPoint decks for technical concepts with official-documentation research, beginner-friendly explanations, dark rounded code blocks, large image-led concept visualizations, glossary terms, and creator-branded start/end slides. Use when Codex is asked to build a teaching presentation, concept explainer deck, lecture-style PPTX, architecture walkthrough, code-learning deck, or student/fresher-friendly technical slide deck.
---

# Concept Deck Professor

Use this skill to turn a technical concept into a clear, editable, presentation-native PPTX with modern Gamma-like visual quality. Teach like a senior architect and IIT-style professor, but write for freshers and students using simple, correct English.

This skill depends on the built-in `Presentations` skill for authoring, rendering, exporting, and visual QA. Use that workflow for PPTX generation.

## Workflow

1. Gather only missing essentials: topic/concept, audience level, programming language or stack for code samples, and desired depth or duration if the user cares.
2. Research official documentation or primary sources before writing technical claims, APIs, syntax, or code examples. If official docs are unavailable, say what source type was used.
3. Build a slide plan before generating slides:
   - learning goal
   - key concept map
   - concept-by-concept teaching path
   - code samples
   - best-fit visualizations
   - glossary terms
4. Define a visual design brief before authoring any slide: Gamma-inspired white canvas, bold dark title, purple/blue/cyan accents, large 3D-style concept visuals, and dark rounded code panels.
5. Read `references/deck-blueprint.md` for the required deck sequence.
6. Read `references/style-guide.md` for readability, theme, language, code, and creator-image rules.
7. Read `references/visualization-guide.md` before designing diagrams or image-led concept slides.
8. Read `references/code-block-style.md` before adding any code sample.
9. Use `assets/style-reference-*.png` as visual quality references for Gamma-like 3D/isometric concept slides.
10. Generate or use high-quality concept images when native shapes cannot reach the expected visual quality. Keep final labels and important text editable where practical.
11. Generate the deck using editable native PPTX content wherever possible, with raster concept art used as a teaching visual when it improves clarity.
12. Render PNG previews and inspect every slide for spelling, readability, text overflow, clipping, overlap, consistent styling, and concept-visual quality before delivery.

## Teaching Rules

- Explain first principles before implementation details.
- Use simple terminology; define difficult terms in plain English.
- Prefer one clear idea per slide.
- For every major concept slide, include:
  - a short explanation
  - a small readable code sample when code helps
  - a visualization that makes the idea easier to understand
- Keep code samples short enough to read on a projected screen.
- Style code samples as dark rounded code panels similar to a modern editor: deep navy background, light monospace text, generous padding, and no cramped text.
- Add speaker-note-worthy detail only when it should not crowd the slide.
- Correct spelling and grammar before export.

## Creator Branding

Use `assets/creator-portrait.png` on the first and last slide by default.

- Start/title slide: include the creator image prominently and tastefully with `Created by Bala Krishna Avula`.
- End/thank-you slide: include the creator image again with a simple closing message.
- Do not place the portrait on every content slide unless the user explicitly asks.

## Quality Gate

Before final response, verify:

- official documentation or primary sources were used for technical claims
- the title slide includes `Created by Bala Krishna Avula`
- the first and last slides include `assets/creator-portrait.png`
- each concept slide has explanation, code sample when useful, and visualization
- glossary slide defines important terms simply
- all text is readable, high contrast, and free of spelling mistakes
- rendered slide previews show no clipped text, overlap, or broken assets
- code slides use dark rounded editor-style blocks and remain readable
- concept visualization slides use a strong central image/diagram comparable to the included style references, not small weak icons or plain boxes
- the deck does not look like a basic template, raw notes, or default PowerPoint output
- final response includes PPTX path, preview path, validation command, and any unresolved issues
