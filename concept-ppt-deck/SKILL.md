---
name: concept-ppt-deck
description: Create polished, editable PowerPoint concept-explainer slide decks for technical topics in the same maroon-on-cream Step-by-Step Guide visual identity as concept-doc-v3. Use when Codex is asked to explain a concept as a PowerPoint, PPT, PPTX, slide deck, teaching deck, training deck, architecture walkthrough, student/fresher-friendly lesson, senior-architect explainer, or Gamma-style educational presentation. Always ground technical claims in authoritative sources before outlining, then build a 12-25 slide editable deck with consistent cream backgrounds, deep maroon accents, navy text, concept visuals, diagrams, code/terminal slides when useful, key takeaways, glossary, and a branded creator close.
---

# Concept PPT Deck

Create a polished educational PowerPoint deck from a technical concept prompt. This is the PowerPoint variant of `concept-doc-v3`: keep the research discipline, page-flow logic, template variety, takeaways, glossary, creator branding, and maroon-on-cream visual identity, but output an editable `.pptx` using the Presentations skill/runtime instead of a PDF carousel.

## Use With Presentations

Use this skill for concept strategy and content rules. Use the `Presentations` skill for the actual PPTX authoring, rendering, export, and visual QA.

Hard requirements:

- Output an editable `.pptx`, not a PDF and not screenshots of slides.
- Build with presentation-native text, shapes, charts, tables, diagrams, and images wherever possible.
- Render final slide PNG previews and inspect representative slides before delivery.
- Include final export path, preview paths, test/render command, and unresolved issues in the final response.

## Hard Rules

1. Ground technical claims before outlining. Use official docs, specs, standards, vendor docs, SDK docs, or canonical repos. Capture source URLs in planning notes and use them for factual accuracy.
2. Default to 12-25 slides. Use fewer only if the user explicitly asks for a short deck; use more only when the concept needs a workshop-length treatment.
3. Default audience is senior architect unless the user specifies beginner, fresher, student, intermediate, executive, or practitioner.
4. Default creator footer/close identity is `By Bala Krishna Avula` unless the user supplies another name or asks to omit it.
5. Preserve the `concept-doc-v3` theme. Do not switch to vendor colors, Microsoft blue, generic SaaS blue, pastel card grids, dark corporate dashboards, or arbitrary palettes unless the user explicitly asks to override the theme.
6. Avoid dense PDF-carousel habits. A PPT slide should have one job, one dominant read, and enough whitespace for live presentation.
7. Do not put long paragraphs into cards. Convert dense explanation into diagrams, process steps, code walkthroughs, tables, speaker notes, or additional slides.
8. Include Key Takeaways near the end. Include a glossary for jargon-heavy topics such as protocols, ML, cloud, security, finance, infra, or developer tooling.
9. Vary slide structures while keeping the same brand system. Do not produce repeated `title + 3 cards` layouts unless the user explicitly asks for a workbook or classroom handout.
10. Proof every slide for spelling, grammar, factual accuracy, text overflow, overlap, and theme consistency before delivery.

## Brand System

This is a hard contract inherited from `concept-doc-v3`. Use these colors as the deck theme unless the user explicitly approves a different brand.

| Role | Color | Usage |
| --- | --- | --- |
| Background | `#FCEDED` | Main slide background on most slides |
| Accent | `#8B0F2A` | Section labels, rules, page numbers, highlights, primary chips |
| Accent shadow | `#6E0B22` | Darker maroon blocks, depth, title emphasis |
| Ink | `#0F2A47` | Main headings and body text |
| Soft ink | `#2f4156` | Supporting copy, captions, footers |
| Code background | `#0E1B2C` | Code blocks |
| Code foreground | `#E6EDF3` | Code text |
| Terminal background | `#0a1628` | Terminal slides |
| Terminal prompt | `#7ee787` | Terminal prompt/accent only |
| Surface | `#FFFFFF` or `#FFF7F7` | Sparse cards, tables, callouts |

Theme rules:

- Use `#FCEDED` as the default slide background. Use deep maroon or code/terminal dark backgrounds only for cover, section dividers, code/terminal slides, or the closing slide.
- Use maroon as the only dominant accent. Do not introduce blue, green, purple, amber, or vendor-brand colors as major accents. If a vendor/product logo color is needed, keep it tiny and secondary.
- Use navy for all readable text. Body text and labels must not be gray-on-cream if contrast becomes weak.
- Keep card/surface fills near white or very pale cream. Do not create multi-color pastel card grids.
- Use one visual identity across the deck: same footer language, same page-number treatment, same accent rules, same corner radius family, same typography scale.
- If showing source/vendor material, adapt it into the deck theme instead of adopting the source brand palette.
- Cover and close slides must stay in the same theme family. Put the creator photo in the lower-left author block, not as a random brand/photo tile elsewhere. Place the creator line directly below the photo, aligned to the same photo width. Do not add extra role text unless the user asks for it.

## PowerPoint Layout System

Use a 16:9 widescreen deck while translating the LinkedIn carousel identity into slide form.

- Slide size: `1920 x 1080` or equivalent 16:9.
- Safe margins: 72-96 px left/right, 54-72 px top/bottom.
- Footer: quiet creator/footer line in soft navy, with a short maroon rule. Keep it consistent on content slides.
- Page number: small maroon number in a stable top-right or footer position.
- Corners: use modest rounded rectangles, roughly 12-20 px radius. Avoid pill-heavy UI except for small section chips.
- Content slides must reserve a fixed header band for the slide title and description before the body starts. Do not let body components begin immediately under a variable-height title/subtitle area.
- Keep at least 24-32 px vertical gap between the slide description and the first body component.
- Keep at least 24-32 px gap between row/column components. Do not let badges, numbers, arrows, or cards visually touch neighboring text.
- Agenda/learning-path numbers must sit in fixed-size badges or fixed-width columns with enough padding; the number must never overlap the title/subtitle text.
- Use a fixed typography scale. Do not choose random font sizes per slide.
- Cover number: 120-150 px. Cover title: 60-72 px.
- H1 / slide title: 56-64 px.
- H2 / card or section heading: 36-42 px.
- H3 / small panel heading: 30-34 px.
- Body: 28-32 px.
- Small body / dense table or glossary definition: 24-26 px.
- Caption / chip / small label: 22-24 px.
- Footer and source text: 18-20 px only when visually secondary; never use this size for teaching content.
- Minimum readable content text: 24 px. If content does not fit at 24 px, shorten the text, split the slide, or move detail into speaker notes. Do not shrink content below 24 px.
- Code: dark rounded block with readable monospace text, never below 22 px.
- Diagrams: use maroon outlines/arrows, cream/white surfaces, navy labels, and restrained depth.
- Avoid giant mostly empty cards. If a card contains only a few lines, either shrink the card to the content, add a meaningful takeaway band, or convert the slide into open typography/diagram layout.
- Nested callouts inside a card must have an explicit gap from the paragraph above them. Never place an examples/callout panel directly under wrapping text without enough breathing room.

## Workflow

### 1. Clarify Only If Needed

Infer missing values when safe. Ask only when the request is too ambiguous to proceed.

Capture:

- Exact topic/concept
- Audience level
- Desired slide count or session length
- Author/creator line
- Brand/style constraints, if any
- Whether the deck is for live teaching, async study, onboarding, lecture, or executive explanation

### 2. Research

Use authoritative sources before writing the outline:

- Specs/protocols: standards body, official spec site, canonical GitHub repo
- SDKs/libraries: official docs, API reference, GitHub README/examples
- Cloud services: Microsoft Learn, AWS docs, Google Cloud docs, product docs
- OpenAI products/APIs: official OpenAI docs only

Do not invent version numbers, limits, API names, defaults, security behavior, pricing, model behavior, or architecture claims.

### 3. Build The Teaching Arc

Use this flow as a starting point, then adapt to the topic:

1. Cover: memorable title, topic-specific visual, audience promise
2. Agenda or learning path
3. What you will master
4. One-sentence definition
5. Why it exists / problem framing
6. Mental model or architecture
7. Core vocabulary and primitives
8. Workflow / lifecycle / request path
9. Practical example
10. Code, CLI, terminal, or configuration walkthrough if relevant
11. Trade-offs and design decisions
12. Common mistakes or myths
13. Production checklist
14. Key takeaways
15. Glossary, if needed
16. Closing / creator slide

## Slide Types

Use these as slide briefs, not rigid templates:

- `cover`: editorial title page with one dominant idea
- `agenda`: learning path with 4-6 sections
- `definition`: one precise definition with supporting labels
- `mental_model`: diagram explaining how to think about the concept
- `architecture`: systems diagram with labeled components and flows
- `steps`: sequential process or lifecycle
- `anatomy`: one object broken into numbered parts
- `code`: readable code block with 1-3 highlighted ideas
- `terminal`: command/output flow, with short annotations
- `compare`: trade-offs, before/after, old/new, or option comparison
- `table`: compact reference, compatibility matrix, or decision guide
- `myth_vs_reality`: misconceptions and corrections
- `timeline`: evolution or lifecycle over time
- `checklist`: production readiness or implementation checklist
- `faq`: common learner questions
- `takeaways`: 5-7 durable points
- `glossary`: 8-12 essential terms for jargon-heavy topics
- `close`: author line, next step, and optional social CTA

## Design Direction

Default style: premium technical education in the `concept-doc-v3` Step-by-Step Guide visual language, clear enough for beginners but serious enough for architects.

Use:

- Strong cover slide, not a generic title page
- Large concept visuals and native diagrams
- Dark rounded code/terminal blocks when code is needed
- Clean tables and comparison slides for decisions
- Short labels and direct annotations instead of paragraphs
- Maroon/navy/cream palette from `concept-doc-v3` as the default and dominant theme
- Consistent slide footer, page number, accent line, and surface treatment across the whole deck
- Speaker notes for extra explanation that would crowd the slide

Avoid:

- PDF carousel pages pasted into PPT
- Screenshots of generated HTML slides
- Repeated card grids
- Tiny source footers on every slide unless user asks for academic citation style
- Decorative blobs, meaningless shapes, generic dashboard openers, and stock-looking filler imagery
- Vendor-colored themes, including Microsoft-blue decks for Microsoft topics, unless the user explicitly asks for vendor branding
- Mixing unrelated card fill colors across slides
- Alternating dark, blue, green, and cream slides without a planned section-divider reason

## Outline Contract

Before authoring JSX/PPTX, create a compact slide plan:

```yaml
deck:
  topic: ""
  audience: ""
  slide_count: 0
  creator_line: "By Bala Krishna Avula"
  theme:
    background: "#FCEDED"
    accent: "#8B0F2A"
    accent_shadow: "#6E0B22"
    ink: "#0F2A47"
    soft_ink: "#2f4156"
  primary_sources:
    - title: ""
      url: ""
  thesis: ""
  arc: ""
slides:
  - n: 1
    type: cover
    title: ""
    job: ""
    visual: ""
    key_points: []
    source_refs: []
    theme_notes: "How this slide uses the maroon/navy/cream system"
```

Keep the plan brief. It exists to protect narrative, evidence, and layout decisions, not to become a full script.

## Verification

After export:

1. Render slide PNG previews with the Presentations workflow.
2. Inspect at least the cover, a dense concept slide, a diagram slide, a code/terminal slide if present, takeaways, and closing slide.
3. Check for overlap, clipping, unreadable text, weak hierarchy, broken assets, and factual/source issues.
4. Run a theme consistency audit:
   - Backgrounds are mostly `#FCEDED`.
   - Accent elements use `#8B0F2A` or `#6E0B22`.
   - Headings/body use navy, not random grays or vendor colors.
   - Cards/tables use white or pale cream, not multi-color pastel palettes.
   - Cover, section, content, takeaways, glossary, and closing feel like one family.
5. Fix and rerender until the deck is usable and theme-consistent.

## Assets

Use `assets/portrait.png` if available for the default creator close/footer. If the user supplies a different headshot or brand asset, prefer the supplied asset.
