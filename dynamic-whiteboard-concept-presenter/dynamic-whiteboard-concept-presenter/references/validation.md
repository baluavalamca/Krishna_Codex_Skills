# Validation

Validate the lesson before images, then validate each generated image before moving to the next slide.

## Lesson Validation

Every slide must pass:

- One main idea only.
- Clear teaching goal.
- Correct audience level.
- Accurate terminology.
- No unsupported vendor/product claims.
- No unnecessary architect detail in fresher view.
- Architect notes are separate when included.

## Research Validation

For current technical topics:

- Official docs or vendor docs are preferred.
- Source URLs must be preserved.
- Version, date, tier, region, preview status, or limits must be mentioned when relevant.
- If facts are inferred, label them as inference.
- If source coverage is weak, say so.

## Image QA

For every generated board image, check:

- Image is 16:9 landscape when intended for a presentation.
- Text is readable.
- Labels are short and accurate.
- Any code shown inside the image is readable, short, source-grounded or clearly pseudocode, and useful for the slide objective.
- No fake UI, fake API, fake dashboard, or invented product screen.
- No invented code imports, methods, classes, parameters, secrets, tokens, or private data.
- Diagram matches the slide objective.
- Layout has safe margins.
- No crowding.
- No tiny handwriting.
- No distracting decoration.

## Regeneration Policy

If image QA fails:

1. Regenerate once with stricter constraints.
2. If it fails again, use Mermaid or HTML fallback.
3. Do not keep spending on repeated image attempts unless the user asks.

## Final Package Validation

Before final handoff, confirm:

- Concept summary is present.
- Slide plan is complete.
- Every slide has an image prompt.
- Every slide has fallback diagram guidance.
- Image generation status is tracked.
- Export options are listed.
- If the user requested an image-only PPT, the deck contains only full-slide images and no extra text boxes.
