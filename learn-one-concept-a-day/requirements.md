# Learn One Concept A Day — End-to-End Codex Skill Requirements

**File purpose:** This document is the final requirement specification for building a reusable **Codex Skill** that automates the complete “Learn One Concept A Day” workflow.

**Primary goal:** The user gives only one input — a topic. Codex must generate a complete kid-friendly educational slide deck with image prompts, generated images, PPTX slides, optional PDF export, validation, and output files with no manual intervention.

---

## 1. Product Vision

Create an automated learning-content factory for children aged **6–12**.

The skill should transform any topic into a complete visual lesson that improves:

- Concept understanding
- English vocabulary
- Curiosity
- Speaking confidence
- Parent-child discussion
- Drawing and creative practice

The output should feel like a friendly classroom lesson taught by **Professor Wonder**.

---

## 2. User Input

### 2.1 Required Input

The user should provide only:

```text
Topic: <any topic>
```

Examples:

```text
Topic: Swimming
Topic: Tortoise
Topic: Charminar
Topic: Azure Functions
Topic: Rain
Topic: Solar System
```

### 2.2 Optional Inputs

The automation may accept optional inputs, but must not require them:

```yaml
age_group: "6-12"
slide_count: "auto"
language_level: "simple English"
output_format:
  - pptx
  - pdf
  - images
style: "kid-friendly bright classroom infographic"
research_depth: "auto"
```

### 2.3 Default Behavior

If only a topic is provided, the skill must automatically:

1. Research the topic if needed.
2. Create a slide plan.
3. Generate slide-by-slide content.
4. Generate image prompts for every slide.
5. Generate or request image generation through the configured image provider.
6. Save images locally.
7. Create a PowerPoint deck using generated images.
8. Export a PDF if supported in the environment.
9. Run validation checks.
10. Return final output file paths.

No manual copy-paste, no manual image download, no manual PPT creation.

---

## 3. Skill Name

Recommended skill name:

```text
learn-one-concept-a-day
```

Recommended folder name:

```text
.skills/learn-one-concept-a-day/
```

---

## 4. Codex Skill Packaging Requirement

The skill must be packaged as a reusable Codex Agent Skill.

Recommended structure:

```text
.skills/
  learn-one-concept-a-day/
    SKILL.md
    requirements.md
    templates/
      slide_plan_template.yaml
      slide_content_schema.yaml
      image_prompt_template.md
      ppt_theme.json
      validation_checklist.yaml
    scripts/
      generate_lesson.py
      generate_images.py
      build_pptx.py
      export_pdf.py
      validate_outputs.py
      run_pipeline.py
    assets/
      characters/
        professor_wonder_placeholder.png
      themes/
        kid_classroom_theme.json
    examples/
      swimming_input.yaml
      elephant_output_manifest.json
    README.md
```

---

## 5. Required Codex Files

### 5.1 `SKILL.md`

The skill must contain a clear `SKILL.md` that tells Codex:

- When to use this skill
- Required workflow
- Output standards
- Slide design rules
- Image generation rules
- PPT generation rules
- Validation rules
- No-manual-intervention policy

### 5.2 `requirements.md`

This file should describe product requirements, functional requirements, non-functional requirements, acceptance criteria, and automation boundaries.

### 5.3 `AGENTS.md`

At the repo root, Codex should include an `AGENTS.md` file to make the behavior persistent across tasks.

Recommended repo-level `AGENTS.md` should include:

```md
# Agent Instructions

When the user asks for Learn One Concept A Day automation, use the `learn-one-concept-a-day` skill.

The user should only need to provide a topic. Do not ask for slide count, style, or layout unless the topic is unsafe or ambiguous.

Always generate:
1. Learning slides
2. All Concepts in One Slide summary slide
3. Final How to Draw activity slide
4. Slide images
5. PPTX deck with images
6. Output manifest
7. Validation report

Use kid-friendly language for ages 6–12.
Use 16:9 layout.
Use large readable text.
Use safe margins.
Avoid cropped elements.
Avoid clutter.
```

---

## 6. End-to-End Automation Workflow

The complete pipeline must run from one command.

Recommended command:

```bash
python scripts/run_pipeline.py --topic "Swimming"
```

Optional command:

```bash
python scripts/run_pipeline.py --topic "Swimming" --output-dir ./outputs/swimming
```

### 6.1 Pipeline Stages

The automation must perform these stages:

```text
1. Input normalization
2. Topic safety check
3. Research and fact gathering
4. Lesson plan generation
5. Slide outline generation
6. Slide content generation
7. Image prompt generation
8. Image generation
9. Image download/save
10. PPTX generation
11. Optional PDF export
12. Quality validation
13. Output manifest generation
14. Final summary response
```

---

## 7. Slide Deck Structure

The skill must use this standard structure unless the user explicitly requests otherwise.

### 7.1 Default Deck Size

Recommended default:

```text
16 slides total
```

The total may vary by topic complexity, but every deck must include:

- Main learning slides
- One “All Concepts in One Slide” summary slide near the end
- One final “How to Draw [Topic]” activity slide

### 7.2 Standard 16-Slide Structure

```text
Slide 1: Title / Wonder Question
Slide 2: What Is [Topic]?
Slide 3: Why [Topic] Matters
Slide 4: Main Parts / Key Components
Slide 5: How It Works
Slide 6: Types / Categories
Slide 7: Real-Life Examples
Slide 8: Step-by-Step Process
Slide 9: Fun Facts
Slide 10: Vocabulary Helper
Slide 11: Common Misconceptions
Slide 12: Safety / Care / Responsibility
Slide 13: Mini Quiz
Slide 14: Parent-Child Conversation + Daily Challenge
Slide 15: [Topic] Concepts in One Slide
Slide 16: How to Draw [Topic]
```

### 7.3 Topic-Specific Adaptation

The skill must adapt slide names intelligently.

Examples:

For animals:

```text
Meet the Animal
Body Parts
Habitat and Food
Life Cycle
Animal Family
Threats and Protection
```

For monuments:

```text
What It Is
Where It Is
Who Built It
Main Parts
History
Why It Is Important
Nearby Places
```

For science topics:

```text
Definition
Why It Exists
How It Works
Parts
Experiment
Real-Life Uses
Safety
```

For technical topics:

```text
Why It Was Introduced
Problem Before This Concept
Architecture
Flow Diagram
Features
Limitations
Best Practices
```

---

## 8. Required Slide Design Standard

Every slide must follow these design rules:

```yaml
aspect_ratio: "16:9 landscape"
resolution_target: "8K prompt quality, PPT-safe output"
style: "kid-friendly educational infographic"
theme: "bright cartoon classroom"
text: "large, readable, simple English"
layout: "clean grid, rounded cards, clear spacing"
safe_margins: true
cropping_allowed: false
text_near_edges_allowed: false
overcrowding_allowed: false
```

### 8.1 Visual Style

Each slide should use:

- Soft bright colors
- Rounded rectangles
- Large icons
- Simple cartoon illustrations
- Clear headings
- Short labels
- White or light card backgrounds
- Consistent Professor Wonder classroom feel

### 8.2 Typography

The automation must ensure:

- Slide titles are large.
- Body text is short.
- No tiny paragraphs.
- No long sentences inside image prompts.
- Maximum 8–10 major visual items per slide.
- Quiz questions are readable.
- Vocabulary cards are readable.

---

## 9. Slide Number Badge Rule

Every generated slide image must include a badge in the top-left corner:

```text
Slide X of Y
```

Example:

```text
Slide 1 of 16
```

The badge must:

- Stay fully inside safe margins.
- Not overlap with the title.
- Be readable.
- Use consistent style across the deck.

---

## 10. Required Summary Slide

Every deck must include:

```text
[Topic] Concepts in One Slide
```

This slide must appear near the end, before the drawing activity slide.

### 10.1 Summary Slide Requirements

It must include:

- Title: `[Topic] Concepts in One Slide`
- Subtitle: `Everything We Learned Today`
- 6–10 concept cards
- Central visual of the topic
- Simple icons
- Large readable text
- Kid-friendly summary language

### 10.2 Example Cards

```text
What It Is
Where We See It
Why It Matters
Main Parts
How It Works
Fun Fact
Safety Tip
Daily Challenge
```

---

## 11. Required Drawing Activity Slide

Every deck must end with:

```text
How to Draw [Topic]
```

### 11.1 Drawing Slide Requirements

The final drawing slide must include:

- Title: `How to Draw [Topic]`
- Subtitle: `8 Simple Steps for Kids`
- 8 step-by-step drawing panels
- Simple black outline drawings
- Suggested painting colors
- Small final colored scene
- “Tips for Kids” box

### 11.2 Drawing Slide Style

```yaml
layout: "8 panels in clean grid"
drawing_style: "simple black outline"
color_section: "suggested colors"
final_scene: "small colored final result"
tips_box: true
safe_margins: true
no_cropping: true
large_text: true
```

---

## 12. Image Generation Requirement

The skill must generate one image per slide.

### 12.1 Image Prompt Generation

For every slide, the skill must generate a complete image prompt with:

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

### 12.2 Standard Image Prompt Footer

Every image prompt must include:

```text
Create a 16:9 landscape high-quality kid-friendly educational infographic slide.
Use large readable text, simple English, bright classroom cartoon style, clean layout, rounded rectangles, clear spacing, and safe margins.
Keep all text, boxes, labels, icons, arrows, and characters fully inside the image.
Do not crop any element.
Do not place text near the edges.
Avoid tiny text, clutter, spelling mistakes, overlapping labels, and unreadable paragraphs.
```

### 12.3 Image Generation Providers

The implementation must support a pluggable image provider.

Recommended providers:

```yaml
image_provider:
  default: "openai"
  supported:
    - openai
    - local_mock
    - custom_http
```

### 12.4 Required Environment Variables

```bash
OPENAI_API_KEY=
IMAGE_PROVIDER=openai
IMAGE_MODEL=
```

The implementation must not hardcode API keys.

### 12.5 Image Output Format

Generated images must be saved as:

```text
outputs/<topic_slug>/images/slide_01.png
outputs/<topic_slug>/images/slide_02.png
...
outputs/<topic_slug>/images/slide_16.png
```

### 12.6 Image Retry Logic

The image generation script must retry if:

- Image is missing.
- Image file is corrupted.
- Image dimensions are wrong.
- Image is not 16:9.
- Required text is obviously absent from generated prompt metadata.
- Provider returns timeout or rate limit.

Recommended retry count:

```yaml
max_retries_per_slide: 3
```

### 12.7 Image Fallback

If image generation fails after retries, the script must create a fallback PPT-safe placeholder image with:

- Slide title
- Main visual description
- “Image generation failed” marker in small footer
- Correct 16:9 dimensions

The pipeline must still complete.

---

## 13. PowerPoint Generation Requirement

The skill must automatically create a PPTX deck.

### 13.1 PPTX Output Path

```text
outputs/<topic_slug>/<topic_slug>_learn_one_concept.pptx
```

Example:

```text
outputs/swimming/swimming_learn_one_concept.pptx
```

### 13.2 PPTX Slide Layout

Each slide in the PPTX should contain:

- The generated slide image as the full-slide background
- Optional speaker notes with:
  - Slide title
  - Teaching script
  - Vocabulary
  - Parent-child prompt
  - Quiz answer if relevant

### 13.3 PPTX Requirements

The PPTX must:

- Use 16:9 widescreen layout.
- Include all slides in correct order.
- Fit each image to the full slide.
- Avoid stretching images incorrectly.
- Preserve image quality.
- Include the title in slide metadata if possible.
- Include speaker notes if supported by the library.

### 13.4 Recommended Library

Use:

```text
python-pptx
```

For PDF export, use one of:

```text
LibreOffice headless
PowerPoint export if available
unoconv if available
```

The pipeline must detect what is installed and skip PDF export gracefully if unavailable.

---

## 14. PDF Export Requirement

If supported in the runtime environment, the skill must export:

```text
outputs/<topic_slug>/<topic_slug>_learn_one_concept.pdf
```

If PDF export is not available, the pipeline must not fail. It must record:

```json
{
  "pdf_export": "skipped",
  "reason": "LibreOffice or PDF export tool not available"
}
```

---

## 15. Output Manifest Requirement

The pipeline must create:

```text
outputs/<topic_slug>/manifest.json
```

The manifest must include:

```json
{
  "topic": "Swimming",
  "topic_slug": "swimming",
  "created_at": "ISO-8601 timestamp",
  "slide_count": 16,
  "outputs": {
    "pptx": "outputs/swimming/swimming_learn_one_concept.pptx",
    "pdf": "outputs/swimming/swimming_learn_one_concept.pdf",
    "images_dir": "outputs/swimming/images",
    "validation_report": "outputs/swimming/validation_report.json"
  },
  "slides": [
    {
      "slide_number": 1,
      "title": "Swimming: A Fun Way to Move in Water",
      "image": "outputs/swimming/images/slide_01.png",
      "prompt": "outputs/swimming/prompts/slide_01.md",
      "status": "generated"
    }
  ]
}
```

---

## 16. Validation Requirement

The pipeline must create:

```text
outputs/<topic_slug>/validation_report.json
```

### 16.1 Validation Checks

The validation script must check:

```yaml
content_checks:
  - topic is present
  - slide count matches manifest
  - all required slides exist
  - summary slide exists
  - drawing slide exists
  - vocabulary slide exists
  - quiz or challenge exists
  - no empty slide titles
  - no unsafe content for kids

image_checks:
  - every slide has an image
  - image files are readable
  - image aspect ratio is 16:9
  - image dimensions meet minimum requirement
  - file size is not zero

ppt_checks:
  - PPTX exists
  - PPTX slide count matches expected count
  - slides are in order
  - images are embedded
  - widescreen layout is used

quality_checks:
  - no overly long slide text
  - no missing slide number badges in prompts
  - no missing safe-margin instruction in prompts
  - no missing no-crop instruction in prompts
```

### 16.2 Minimum Pass Criteria

The pipeline passes only if:

```yaml
required:
  pptx_created: true
  all_images_created_or_fallback: true
  slide_count_correct: true
  summary_slide_present: true
  drawing_slide_present: true
  manifest_created: true
```

---

## 17. Research Requirement

The skill must decide research depth automatically.

### 17.1 When Research Is Required

Research is required for:

- Science facts
- History
- Geography
- Health and safety
- Technical topics
- Current or changing topics
- Any topic with factual risk

### 17.2 Research Source Priority

Use sources in this order:

```text
1. Official documentation or official websites
2. Educational institutions
3. Government or museum sources
4. Reputable encyclopedic sources
5. Trusted kids education sources
```

### 17.3 Research Output

Research should be saved as:

```text
outputs/<topic_slug>/research_notes.md
```

### 17.4 Kid-Friendly Conversion

Research must be converted into:

- Simple explanations
- Safe examples
- Short vocabulary
- Clear analogies
- No scary or graphic details
- No adult-only content

---

## 18. Safety Requirement

The skill must be child-safe.

### 18.1 Prohibited Content

Do not generate:

- Graphic violence
- Sexual content
- Self-harm content
- Dangerous instructions
- Drug or weapon instructions
- Unsafe challenges
- Hate or harassment
- Body shaming
- Fear-heavy imagery

### 18.2 Sensitive Topics

For topics involving danger, health, animals, disasters, machines, fire, water, electricity, or roads:

- Include safety guidance.
- Keep tone calm.
- Avoid detailed harmful instructions.
- Encourage adult supervision where appropriate.

---

## 19. Content Generation Requirements

Each slide should include:

```yaml
title: string
subtitle: optional string
main_idea: string
kid_explanation: string
visual_elements: list
onslide_text: list
teacher_notes: string
vocabulary: optional list
activity: optional string
quiz: optional object
image_prompt: string
```

### 19.1 Language Rules

Use:

- Simple English
- Short sentences
- Friendly tone
- Curious questions
- Clear examples
- Age-appropriate vocabulary

Avoid:

- Long paragraphs
- Technical jargon without explanation
- Too many numbers
- Dense text
- Boring textbook tone

---

## 20. Professor Wonder Persona

The automation should include a friendly guide named:

```text
Professor Wonder
```

Professor Wonder may appear:

- On the title slide
- On vocabulary slide
- On quiz slide
- On challenge slide
- On summary slide

Persona style:

```text
Kind, curious, encouraging, classroom teacher, explains big ideas simply.
```

---

## 21. File Naming Standard

Use topic slug format:

```text
lowercase-with-hyphens
```

Example:

```text
Solar System -> solar-system
Azure Functions -> azure-functions
```

### 21.1 Output Folder

```text
outputs/<topic_slug>/
```

### 21.2 Required Files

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
    slide_02.png
  prompts/
    slide_01.md
    slide_02.md
```

---

## 22. Implementation Architecture

### 22.1 Recommended Python Modules

```text
scripts/
  run_pipeline.py
  topic_normalizer.py
  safety_checker.py
  research_agent.py
  slide_planner.py
  content_generator.py
  image_prompt_generator.py
  image_generator.py
  ppt_builder.py
  pdf_exporter.py
  validator.py
  manifest_writer.py
```

### 22.2 Data Flow

```text
User Topic
  -> Normalize Topic
  -> Safety Check
  -> Research Notes
  -> Slide Plan
  -> Slide Content JSON
  -> Image Prompts
  -> Generated Images
  -> PPTX Deck
  -> PDF Export
  -> Validation Report
  -> Manifest
  -> Final Output
```

### 22.3 Technical Flow Diagram

```mermaid
flowchart TD
    A[User enters topic] --> B[Normalize topic]
    B --> C[Safety checker]
    C --> D[Research agent]
    D --> E[Slide planner]
    E --> F[Content generator]
    F --> G[Image prompt generator]
    G --> H[Image generator]
    H --> I[Save slide images]
    I --> J[PPTX builder]
    J --> K[PDF exporter]
    K --> L[Validator]
    L --> M[Manifest writer]
    M --> N[Final outputs]
```

### 22.4 Architecture Diagram

```mermaid
flowchart LR
    User[User] --> Codex[Codex App / Codex CLI]
    Codex --> Skill[Learn One Concept Skill]
    Skill --> Research[Research Module]
    Skill --> Content[Content Module]
    Skill --> ImagePrompt[Image Prompt Module]
    Skill --> ImageAPI[Image Provider]
    ImageAPI --> Images[Slide Images]
    Skill --> PPT[PPTX Builder]
    Images --> PPT
    PPT --> Export[PDF Exporter]
    Skill --> Validate[Validator]
    Validate --> Manifest[Manifest + Report]
```

---

## 23. Script Requirements

### 23.1 `run_pipeline.py`

Responsibilities:

- Parse topic input.
- Create output directories.
- Run all stages.
- Stop only for critical safety issues.
- Continue with fallback images if image generation fails.
- Print final file paths.

CLI:

```bash
python scripts/run_pipeline.py --topic "Swimming"
```

### 23.2 `slide_planner.py`

Must generate slide plan using standard structure.

Output:

```text
outputs/<topic_slug>/slide_plan.yaml
```

### 23.3 `content_generator.py`

Must generate complete slide content.

Output:

```text
outputs/<topic_slug>/slide_content.json
```

### 23.4 `image_prompt_generator.py`

Must create one `.md` prompt per slide.

Output:

```text
outputs/<topic_slug>/prompts/slide_01.md
```

### 23.5 `image_generator.py`

Must call configured provider and save images.

Output:

```text
outputs/<topic_slug>/images/slide_01.png
```

### 23.6 `ppt_builder.py`

Must create PPTX deck.

Output:

```text
outputs/<topic_slug>/<topic_slug>_learn_one_concept.pptx
```

### 23.7 `validator.py`

Must validate images, PPTX, slide count, and required slides.

Output:

```text
outputs/<topic_slug>/validation_report.json
```

---

## 24. Image Provider Interface

Create a common interface:

```python
class ImageProvider:
    def generate(self, prompt: str, output_path: str, size: str = "16:9") -> dict:
        pass
```

### 24.1 Provider Result

```json
{
  "status": "success",
  "output_path": "outputs/swimming/images/slide_01.png",
  "provider": "openai",
  "model": "configured-model-name",
  "attempts": 1
}
```

---

## 25. PPT Builder Interface

Create:

```python
def build_pptx(slides: list, images_dir: str, output_path: str) -> dict:
    pass
```

Requirements:

- Widescreen layout
- One image per slide
- Full-slide image fit
- Speaker notes if supported
- Metadata if supported

---

## 26. Error Handling

### 26.1 Non-Critical Errors

The pipeline must continue for:

- One image generation failure
- PDF export unavailable
- Missing optional speaker notes
- Minor validation warning

### 26.2 Critical Errors

The pipeline must stop for:

- Unsafe topic
- Missing topic
- No write permission
- Missing required dependencies for PPTX generation
- Invalid slide content JSON

### 26.3 Error Report

Errors must be written to:

```text
outputs/<topic_slug>/errors.log
```

---

## 27. Dependency Requirements

Recommended `requirements.txt`:

```txt
python-pptx
Pillow
pydantic
pyyaml
python-dotenv
requests
openai
rich
```

Optional:

```txt
reportlab
pdf2image
```

---

## 28. Environment Setup

Recommended `.env.example`:

```bash
OPENAI_API_KEY=
IMAGE_PROVIDER=openai
IMAGE_MODEL=
OUTPUT_DIR=outputs
DEFAULT_SLIDE_COUNT=16
EXPORT_PDF=true
```

---

## 29. Testing Requirements

Create tests for:

```text
tests/
  test_topic_normalizer.py
  test_slide_plan.py
  test_image_prompt_generator.py
  test_ppt_builder.py
  test_validator.py
```

### 29.1 Test Cases

Must test:

- Topic with spaces
- Topic with special characters
- Animal topic
- Science topic
- Monument topic
- Technical topic
- Image fallback behavior
- PPTX slide count
- Missing PDF exporter
- Required summary slide
- Required drawing slide

---

## 30. Acceptance Criteria

The implementation is complete only when all criteria pass.

### 30.1 User Experience Criteria

Given:

```text
Topic: Swimming
```

The system must automatically produce:

```text
outputs/swimming/swimming_learn_one_concept.pptx
outputs/swimming/swimming_learn_one_concept.pdf
outputs/swimming/images/slide_01.png
...
outputs/swimming/manifest.json
outputs/swimming/validation_report.json
```

The user should not need to:

- Write slide prompts manually
- Copy prompts manually
- Generate images manually
- Download images manually
- Create PPT manually
- Insert images manually
- Export PDF manually

### 30.2 Quality Criteria

The deck must:

- Be kid-friendly
- Use simple English
- Use 16:9 layout
- Have large readable text
- Include generated images
- Include no cropped visual elements in prompts
- Include a summary slide
- Include a final drawing slide
- Include vocabulary and quiz/challenge
- Pass validation

---

## 31. Example User Prompt for Codex App

Use this prompt inside Codex App after adding the skill:

```text
Use the learn-one-concept-a-day skill.

Build the complete end-to-end automation in this repo.

The user should provide only a topic. The pipeline must research the topic, create slide content, generate image prompts, generate images, save images, create a 16:9 PPTX deck with those images, optionally export PDF, validate all outputs, and create a manifest.

Create all required files, scripts, templates, tests, README, .env.example, and AGENTS.md.

Use Python. Use python-pptx for PPT generation. Use a pluggable image provider. Do not hardcode API keys. Include fallback placeholder image generation if image API fails.

Default topic for testing: Swimming.
```

---

## 32. Example Runtime Command

```bash
python scripts/run_pipeline.py --topic "Swimming"
```

Expected terminal output:

```text
✅ Topic normalized: swimming
✅ Research notes created
✅ Slide plan created: 16 slides
✅ Slide content created
✅ Image prompts created
✅ Images generated: 16/16
✅ PPTX created: outputs/swimming/swimming_learn_one_concept.pptx
✅ PDF created: outputs/swimming/swimming_learn_one_concept.pdf
✅ Validation passed
✅ Manifest created
```

---

## 33. README Requirements

The generated repo must include a `README.md` with:

```text
1. What this project does
2. How to install dependencies
3. How to configure environment variables
4. How to run the pipeline
5. How to change image provider
6. How to export PPTX/PDF
7. Output folder structure
8. Troubleshooting
9. Example topic commands
```

---

## 34. No Manual Intervention Policy

The following are not acceptable:

```text
Generate prompts only and ask user to paste them elsewhere.
Generate text only and ask user to create PPT manually.
Generate images but ask user to download manually.
Create PPT without images.
Skip validation.
Require user to provide slide-by-slide content.
Require user to provide style instructions every time.
```

The only acceptable required user input is:

```text
Topic
```

---

## 35. Definition of Done

The skill is done when:

```yaml
codex_skill_created: true
repo_files_created: true
pipeline_runs_from_one_command: true
topic_only_input_supported: true
slide_content_generated: true
image_prompts_generated: true
images_generated_or_fallback_created: true
pptx_created_with_images: true
pdf_export_attempted: true
manifest_created: true
validation_report_created: true
tests_added: true
readme_added: true
manual_intervention_required: false
```

---

## 36. Future Enhancements

After the first working version, add:

- Voice narration script
- Animated video export
- HTML slide export
- LinkedIn carousel export
- Multi-language support
- Parent worksheet PDF
- Student activity sheet
- Teacher lesson plan
- Batch mode for multiple topics
- Daily scheduled topic generation
- Web UI for topic entry
- Brand/theme selector
- Reusable Professor Wonder character pack

---

## 37. Final Instruction to Codex

When implementing this skill, Codex must behave like an automation engineer, prompt engineer, curriculum designer, kid-friendly visual designer, and PPT generation developer.

The final system must be reliable enough that the user can run:

```bash
python scripts/run_pipeline.py --topic "Any Topic"
```

And receive a complete visual learning deck with generated images and PPTX output.

No manual intervention should be required after the topic is given.
