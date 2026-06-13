# Slide System

Create a teaching sequence before prompts or images. Each slide must teach one idea.

## Default Slide Sequence

Use this for most concepts:

1. What is this concept?
2. Real-world analogy.
3. Why it exists.
4. Problem it solves.
5. Core working flow.
6. Main components.
7. Practical example.
8. Common mistakes.
9. Architect view: boundaries, tradeoffs, risks.
10. Recap or quiz.

For small concepts, merge or remove slides to produce 5-7 strong slides. For medium concepts, use 8-12 slides. For a complete board presentation, use 16 slides. For complex concepts, create a module map first and build one module at a time.

## Complete 16-Slide Sequence

Use this sequence when the user asks for a full presentation:

1. Concept title and one-line meaning.
2. Why this concept came into picture.
3. Why we need this concept.
4. What problem it solves.
5. Real-world analogy.
6. Core working flow.
7. Main building blocks.
8. How to implement it.
9. How to choose this concept or pattern.
10. Solution architect view: boundaries and dependencies.
11. Advantages.
12. Disadvantages.
13. Thresholds and sizing signals.
14. Limitations and drawbacks.
15. Interview questions and how to answer.
16. Recap, decision checklist, and glossary.

For image-only decks, each slide image must include only the minimum necessary labels to teach the visual. Detailed explanations belong in `.mdf` notes.

## Code Samples

Add code samples when the concept demands implementation detail, such as APIs, SDKs, frameworks, cloud automation, DevOps, AI agents, data pipelines, architecture-as-code, or design patterns.

For image-only decks:

- Put only a compact code sketch inside the image when it materially improves understanding.
- Keep code inside an image to 3-6 short lines.
- Prefer pseudocode for architecture concepts and real source-grounded syntax for APIs/SDKs.
- Use large monospace text and high contrast.
- Do not include secrets, tokens, private URLs, or environment values.
- Do not invent methods, classes, parameters, imports, or vendor APIs.
- Put longer runnable examples in `.mdf` notes, not in the slide image.

## Audience Routing

Default view is fresher/student. Keep architect details separate unless the user asks for deeper content.

Fresher path:

- Meaning.
- Analogy.
- Why it matters.
- Step-by-step flow.
- Simple board visual.
- Example.
- Mistakes.
- Quiz.

Developer path:

- Meaning.
- Interface, syntax, or API surface.
- Runtime flow.
- Example.
- Debugging.
- Testing and performance notes.

Architect path:

- One-line meaning.
- System placement.
- Boundaries and dependencies.
- Tradeoffs.
- Security, reliability, observability, and cost.
- Decision guide.

## Board Style Rules

Whiteboard is the default.

Use whiteboard for:

- Technical concepts.
- Architecture flows.
- APIs, SDKs, cloud, AI, DevOps, and code explanations.
- PPT, PDF, HTML deck, and carousel export.

Use greenboard only for:

- Intro or recap.
- Formula-heavy topics.
- Professor-style explanation moments.
- Short slides with minimal labels.

## Visual Layout Rules

- Use 16:9 landscape composition for presentation images.
- One central diagram per slide.
- 3-5 short labels per image.
- Left-to-right or top-to-bottom flow.
- Large readable text.
- Safe margins.
- No paragraphs inside the image.
- No tiny handwriting.
- No fake dashboards.
- No fake APIs or fake product UI.
- No invented code APIs, imports, classes, or parameters.
- No decorative clutter.

## Architect Notes

For serious technical concepts, include architect notes separately:

- Boundaries.
- Dependencies.
- Failure modes.
- Security concerns.
- Performance and cost concerns.
- Observability and support.
- When to use and when not to use.

## Required Explanation Notes

When producing backend notes or `.mdf` files, answer these questions explicitly:

- Why did this concept come into picture?
- Why do we need this concept?
- What problem does it solve?
- How do we implement it?
- How do we choose this concept or pattern?
- What are the advantages?
- What are the disadvantages?
- What are the thresholds or sizing signals?
- What are the limitations, drawbacks, and failure modes?
- What interview questions should a solution architect expect, and how should they answer?
- What code samples, pseudocode, config snippets, or CLI examples help explain implementation?
