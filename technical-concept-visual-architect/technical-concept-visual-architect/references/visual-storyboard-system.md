# Visual Storyboard System

Use this for slide outlines, diagrams, visual explanations, image prompts, and presentation-ready teaching plans.

## Visual Principles

- One idea per slide or visual block.
- Prefer diagrams, flows, tables, and annotated code over long paragraphs.
- Show concrete inputs, outputs, boundaries, state transitions, and failure points.
- Use visual metaphors only when they clarify the technical truth.
- Keep text readable and avoid crowded layouts.

## Slide Types By Concept

Variables and data types:

- memory box
- value lifecycle
- type boundary
- mutation vs immutability
- scope map

Functions and methods:

- input-process-output flow
- call stack trace
- parameter table
- return-value map
- error path

Classes and objects:

- blueprint vs instance
- property/method map
- lifecycle diagram
- collaboration diagram
- inheritance/composition comparison

APIs and SDKs:

- request/response flow
- auth boundary
- client/server responsibility map
- retry/error/timeout path
- version and compatibility matrix

Frameworks and cloud services:

- layered architecture
- control plane vs data plane
- integration map
- deployment/runtime lifecycle
- observability and support dashboard

AI agents and RAG:

- user request to model/tool/data flow
- retrieval pipeline
- tool-calling loop
- memory/context boundary
- evaluation and guardrail map

## Image Prompt Template

Use image prompts only when requested or when visual assets materially improve the output.

Template:

```text
Create a clean technical teaching visual about [concept].
Audience: [beginner/developer/architect].
Show: [inputs], [core process], [outputs], [failure/decision point if useful].
Style: professional educational infographic, clear labels, readable spacing, no tiny text.
Avoid: unsupported vendor UI, fake API names, clutter, decorative code that is not explained.
```

## Diagram Guidance

- Use Mermaid for architecture, flow, sequence, state, and decision diagrams when suitable.
- Use tables for parameters, return values, errors, and comparisons.
- For presentation handoff, describe diagrams in enough detail for `universal-presentation-architect` or deck-generation skills to render them consistently.
