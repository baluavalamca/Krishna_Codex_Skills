---
name: learn-one-concept-a-day
description: Use when the user provides a topic and wants a complete kid-friendly Learn One Concept A Day lesson deck generated end to end, including research, slide plan, image prompts, slide images, PPTX, optional PDF export, manifest, and validation with only the topic required.
metadata:
  short-description: Build kid-friendly concept decks from one topic
---

# Learn One Concept A Day

Use this skill when the user asks to build, automate, or run a "Learn One Concept A Day" workflow, or when they provide a topic and expect a complete child-friendly educational slide deck.

The user should only need to provide:

```text
Topic: <any topic>
```

Optional inputs such as age group, slide count, output format, style, or research depth may be honored, but do not require them unless the topic is unsafe or ambiguous.

## Core Workflow

1. Normalize the topic into a lowercase hyphenated slug.
2. Run a child-safety check. Stop only for unsafe topics or missing topic.
3. Research the topic when facts may matter. Prefer official documentation, official websites, educational institutions, government or museum sources, reputable encyclopedic sources, then trusted kids education sources.
4. Save research notes to `outputs/<topic_slug>/research_notes.md`.
5. Create a slide plan using the default 16-slide structure unless the user explicitly requests another count.
6. Generate complete slide content in simple English for ages 6-12.
7. Generate one image prompt per slide with required text, visual scene, layout, safe-margin instructions, and negative constraints.
8. Generate or request one slide image per prompt through the configured image provider.
9. If image generation fails, create a PPT-safe 16:9 fallback placeholder so the pipeline can continue.
10. Build a 16:9 PowerPoint deck with each generated image fitted full-slide.
11. Attempt PDF export if supported by the environment. If unavailable, skip gracefully and record the reason.
12. Validate content, images, PPTX, required slides, and output manifest.
13. Return final output paths for PPTX, PDF status/path, images directory, manifest, and validation report.

For full product requirements and acceptance criteria, read `requirements.md`.

## Required Deck Structure

Default to 16 slides:

1. Title / Wonder Question
2. What Is `[Topic]`?
3. Why `[Topic]` Matters
4. Main Parts / Key Components
5. How It Works
6. Types / Categories
7. Real-Life Examples
8. Step-by-Step Process
9. Fun Facts
10. Vocabulary Helper
11. Common Misconceptions
12. Safety / Care / Responsibility
13. Mini Quiz
14. Parent-Child Conversation + Daily Challenge
15. `[Topic]` Concepts in One Slide
16. How to Draw `[Topic]`

Adapt slide names intelligently for the topic type:

- Animals: body parts, habitat, food, life cycle, animal family, protection.
- Monuments: location, builder, history, main parts, importance, nearby places.
- Science: definition, why it exists, how it works, parts, experiment, real-life uses, safety.
- Technical topics: problem before the concept, architecture, flow, features, limitations, best practices.

## Content Standards

- Audience: children aged 6-12.
- Persona: Professor Wonder, a kind and curious classroom teacher.
- Language: simple English, short sentences, friendly tone, clear examples.
- Include vocabulary, quiz or challenge, parent-child discussion, and creative practice.
- Avoid dense text, unexplained jargon, scary details, adult-only content, and harmful instructions.
- For risky topics involving water, roads, electricity, fire, machines, disasters, animals, or health, include calm safety guidance and adult supervision where appropriate.

## Visual Standards

Every slide image must be a 16:9 kid-friendly educational infographic with:

- Bright classroom cartoon style.
- Large readable text.
- Clean grid layout.
- Rounded cards.
- Clear spacing.
- Safe margins.
- No cropping.
- No text near edges.
- No overlapping labels or tiny paragraphs.
- A readable top-left badge: `Slide X of Y`.

Every deck must include:

- A near-final `[Topic] Concepts in One Slide` summary slide with 6-10 concept cards.
- A final `How to Draw [Topic]` activity slide with 8 simple drawing panels, suggested colors, final colored scene, and tips for kids.

## Image Prompt Rules

Create one prompt file per slide:

```text
outputs/<topic_slug>/prompts/slide_01.md
```

Each prompt must include:

```yaml
slide_number: integer
total_slides: integer
title: string
subtitle: optional string
main_idea: string
visual_scene: string
required_text: list
layout: string
style: string
safety_margin_rules: string
negative_constraints: list
```

Append this footer to every image prompt:

```text
Create a 16:9 landscape high-quality kid-friendly educational infographic slide.
Use large readable text, simple English, bright classroom cartoon style, clean layout, rounded rectangles, clear spacing, and safe margins.
Keep all text, boxes, labels, icons, arrows, and characters fully inside the image.
Do not crop any element.
Do not place text near the edges.
Avoid tiny text, clutter, spelling mistakes, overlapping labels, and unreadable paragraphs.
```

Use a pluggable image provider. Do not hardcode API keys. Honor:

```text
OPENAI_API_KEY
IMAGE_PROVIDER
IMAGE_MODEL
```

## Output Contract

Use this folder layout:

```text
outputs/<topic_slug>/
  research_notes.md
  slide_plan.yaml
  slide_content.json
  manifest.json
  validation_report.json
  <topic_slug>_learn_one_concept.pptx
  <topic_slug>_learn_one_concept.pdf
  images/
    slide_01.png
  prompts/
    slide_01.md
```

The pipeline command should be:

```bash
python scripts/run_pipeline.py --topic "Swimming"
```

or:

```bash
python scripts/run_pipeline.py --topic "Swimming" --output-dir ./outputs/swimming
```

If building the implementation in a repo, prefer Python with `python-pptx`, `Pillow`, `pydantic`, `pyyaml`, `python-dotenv`, `requests`, `openai`, and `rich`.

## Validation

Before claiming completion, verify:

- PPTX exists and has the expected slide count.
- All slide images exist, are readable, and are 16:9.
- Summary slide exists.
- Drawing activity slide exists.
- Vocabulary slide exists.
- Quiz or challenge exists.
- Manifest exists.
- Validation report exists.
- PDF export was created or skipped with a recorded reason.
- Manual intervention is not required after topic input.

The pipeline may pass with fallback images, but it must record fallback status in the manifest and validation report.
