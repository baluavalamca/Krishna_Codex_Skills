# User Guide

Use this skill when the user wants a concept converted into a whiteboard or greenboard teaching presentation.

## Best Prompt Shapes

Minimal prompt:

```text
Use $dynamic-whiteboard-concept-presenter for Kubernetes Services.
```

Expected behavior: create the full default artifact package automatically.

```text
Use $dynamic-whiteboard-concept-presenter to explain Azure Logic Apps to freshers. Create the slide plan and image prompts first. Generate images one by one.
```

```text
Use $dynamic-whiteboard-concept-presenter to create a complete 16-slide image-only PowerPoint on agent harnesses. Save detailed explanation, interview Q&A, code samples, and instructions in .mdf files. Generate 16:9 whiteboard images and attach them as full-slide images in the PPT.
```

```text
Use $dynamic-whiteboard-concept-presenter for RAG architecture. Make it whiteboard style, 10 slides, with architect notes separate.
```

```text
Use $dynamic-whiteboard-concept-presenter to create a greenboard professor-style explanation of backpropagation. Generate only Slide 1 image first.
```

```text
Use $dynamic-whiteboard-concept-presenter for Kubernetes services. Research official docs first, then create slide plan, prompts, and Mermaid fallbacks.
```

## Typical Output

The skill should produce:

1. Concept understanding summary.
2. Slide-by-slide teaching plan.
3. Image prompt per slide.
4. Mermaid or HTML fallback per slide.
5. Sequential image generation status.
6. Actual image files when requested.
7. Actual PPT/PDF/HTML/carousel file when requested.

When invoked with only a concept name, the skill should behave as if the user requested a complete 16-slide image-only whiteboard PPT with `.mdf` notes.

## Practical Defaults

- Use whiteboard style for most technical concepts.
- Use greenboard only for intro, recap, formulas, or professor-style boards.
- Generate images one by one.
- Use Mermaid fallback if image quality is poor.
- Research first for current APIs, SDKs, cloud, AI products, pricing, security, and version-sensitive behavior.
- If the user asks for a PPT, do not stop at Markdown; create the PPT and report the file path.
- If the user gives only a concept name with this skill, do not ask for missing presentation details; use the default complete artifact workflow.
