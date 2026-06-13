# Node-Based Workflow

Use this workflow when the user gives a concept and wants a whiteboard/greenboard explanation, slide plan, image prompts, or generated board images.

## Nodes

| Node | Purpose | Output |
| --- | --- | --- |
| Router | Classify concept, domain, depth, audience, and research risk. | `scope_definition` |
| Research | Gather official or trusted facts when required. | `grounded_fact_sheet` |
| Slide Planner | Convert the concept into a one-idea-per-slide teaching sequence. | `slide_plan` |
| Prompt Generator | Create one image prompt and one fallback diagram idea per slide. | `visual_prompt_pack` |
| Image Generator | Generate actual 16:9 board images when artifacts are requested. | `image_status` |
| Visual QA | Review readability, correctness, spacing, and hallucinations. | `qa_result` |
| Fallback Renderer | Use Mermaid/HTML when generated image quality is poor. | `fallback_visual` |
| Export | Create actual PPT, PDF, HTML, or carousel files when requested. | `export_package` |

## Artifact Mode

If this skill is explicitly invoked and the user gives only a concept name, switch to artifact mode automatically.

If the user asks to generate, create, build, make, export, or produce images, slides, a deck, a PPT, a PowerPoint, a PDF, an HTML deck, or a carousel, switch from planning mode to artifact mode.

Artifact mode requires real output files:

1. `.mdf` notes for detailed explanation, instructions, interview Q&A, code samples when useful, and source notes.
2. One 16:9 whiteboard/greenboard image per planned slide, unless image tooling is unavailable.
3. A final image-only PPTX when presentation/PPT/deck/PowerPoint is requested.
4. Validation of file existence, slide count, image dimensions, and PPTX integrity when possible.

Do not treat "export options" as completion. Export options are only useful when the user asked for options. If the user requested a PPT, create the PPT.

## Concept-Name-Only Default

When the user provides only a concept name while invoking this skill, assume this target:

- Output: complete artifact package.
- Slide count: 16 unless the concept is too small; if too small, still prefer 16 with recap, glossary, interview, and implementation slides.
- PPT style: image-only.
- Image style: 16:9 clean whiteboard infographic.
- Notes: `.mdf` files for detailed explanation, instructions, interview Q&A, code samples when relevant, source notes, and image plan.
- Final response: file paths and validation.

Do not ask for confirmation unless required source access, image generation, or PPT creation is blocked.

## Router Rules

Classify the concept as one of:

- Code primitive, callable unit, object model.
- API, SDK, framework, library, CLI.
- Cloud service, DevOps, security, observability.
- Architecture pattern, integration pattern, database concept.
- AI model, AI agent, RAG, tool calling, evaluation, orchestration.
- General academic or business concept.

Depth defaults:

- Small: 5-7 slides.
- Medium: 8-12 slides.
- Complex: modules first, then generate one module at a time.

## Research Gate

Research official sources before lesson generation when the concept involves:

- Current APIs, SDKs, cloud services, AI tools, pricing, licensing, limits, security, deprecations, feature status, or vendor-specific behavior.
- Named versions, preview features, regions, tiers, or products.

If no source is available:

- For current/vendor topics: stop and ask for a documentation link or permission to proceed with clearly labeled assumptions.
- For evergreen topics: proceed and label the content as general teaching guidance.

## Sequential Image Generation

Do not generate all images at once unless the user explicitly requests parallel image generation and the available image tool supports it.

1. Generate Slide 1 image.
2. QA the image.
3. If good, continue to Slide 2.
4. If poor, regenerate once with stricter prompt.
5. If still poor, use fallback diagram.
6. Repeat until the selected slide range is complete.

Track status per slide:

- `planned`
- `prompt_ready`
- `image_generated`
- `qa_passed`
- `regenerated`
- `fallback_used`
- `skipped`

If the user requested a PPT or final deck, `prompt_ready` is not a final status. Each slide must end as `image_generated`, `qa_passed`, or `fallback_used`.

## Output Contract

Use this compact contract when producing a complete package:

```json
{
  "concept_summary": {
    "concept": "",
    "classification": "",
    "audience": "fresher/student",
    "depth": "small|medium|complex",
    "research_required": true,
    "source_context": []
  },
  "slides": [
    {
      "slide_number": 1,
      "title": "",
      "teaching_goal": "",
      "audience_layer": "fresher|developer|architect",
      "board_style": "whiteboard|greenboard",
      "key_labels": [],
      "image_prompt": "",
      "fallback": {
        "type": "mermaid|html",
        "description": "",
        "code": ""
      },
      "generation_status": "prompt_ready",
      "qa_notes": []
    }
  ],
  "export_options": ["PPT", "PDF", "HTML deck", "carousel"]
}
```
