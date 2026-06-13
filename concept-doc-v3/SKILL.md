---
name: concept-doc-v3
description: Generate a 15-25 page LinkedIn-carousel-style concept-explainer PDF for any technical topic, with a maroon-on-cream Step-by-Step Guide visual identity. v3 adds 10 new templates (steps, stats, quote, faq, timeline, anatomy, terminal, section_divider, agenda, myth_vs_reality) plus auto-inserted Key Takeaways and Glossary pages, a built-in linter for page-overflow and template variety, and a photo prep utility. Triggers when the user asks to "explain a concept as a deck/PDF/carousel", "make a concept document", "build a learning guide PDF", "create a topic explainer" or any variant referring to a multi-page concept doc with author photo footer. The skill ALWAYS grounds technical claims in official documentation via WebSearch before writing the outline — never hallucinate. Page count, per-page templates, and end-of-deck recap/glossary are decided dynamically from topic, audience and depth.
---

# concept-doc v3 — Dynamic Concept-Generation Document Skill

## When to use this skill

Trigger when the user wants a **multi-page visual concept explainer** in PDF form, especially in the style of a LinkedIn educational carousel. Phrases that should activate it:

- "explain X as a step-by-step deck"
- "make a concept document about Y"
- "build a 15-25 page guide"
- "carousel-style PDF for [topic]"
- "concept-doc skill for [topic]"
- any reference to a "Step-by-Step Guide" with numbered pages and an author photo footer

## Hard rules (non-negotiable)

1. **Never hallucinate technical content.** Before writing the outline, run `WebSearch` (or fetch official docs) to ground every concrete claim — version numbers, API names, protocol fields, defaults, behaviour. Cite the source URL inside `_provenance.primary_sources`.
2. **15-25 total pages**, including cover, takeaways, glossary, and closing. Run `python3 scripts/generate.py outline.json --lint` to confirm before render.
3. **Senior-architect tone by default.** Adjust if the user picks beginner / intermediate.
4. **No spelling, grammar or factual errors.** Proof the outline JSON before render. The linter flags page-overflow risks but not spelling — read every step.
5. **Author identity comes from the user.** Default: `By Bala Krishna Avula`.
6. **Body text never below 22px** in the rendered PDF — readability comes first.
7. **Template variety.** No 3 consecutive pages with the same template (linter enforces this; only `code` may repeat).
8. **Always include Key Takeaways before closing.** It dramatically improves retention.
9. **Glossary is recommended for jargon-heavy topics** — protocols, ML, finance, security, infra. Skip only if the topic is plain English.

## Workflow

### Step 1 — Clarify with `AskUserQuestion`
Confirm the four parameters (skip only if user already specified all):
- The exact concept / topic
- Target audience (beginner / intermediate / senior architect)
- Approximate length (~15 / ~20 / ~25 pages)
- Author footer line ("By <Name>" / "Follow <Name>" / etc.)

### Step 2 — Research (mandatory)
Run `WebSearch` against the canonical authoritative source:
- Specs / standards: spec org website + GitHub spec repo
- SDKs / libraries: official docs + GitHub README/examples
- Cloud services: vendor docs (`docs.aws.amazon.com`, `learn.microsoft.com`, `cloud.google.com`)

Capture URLs in `_provenance.primary_sources` inside the outline JSON.

### Step 3 — Plan the outline
Aim for this rough flow (adjust to topic):
1. **Cover** — auto from `cover` block
2. **Agenda** (optional, recommended for ≥20 pages) — `template: agenda`
3. **What you'll master** — `template: features`
4. **One-sentence definition** — `template: callout`
5. **Why it exists / problem framing** — `template: compare` or `myth_vs_reality`
6. **Architecture / mental model** — `template: diagram` or `anatomy`
7. **Core concepts** — mix of `features`, `code`, `terminal`, `table`
8. **Workflow / process** — `template: steps`
9. **Trade-offs and decisions** — `template: compare` or `table`
10. **Section divider** if topic has Part 1 / Part 2 split
11. **Real numbers** — `template: stats`
12. **Industry quote / authoritative voice** — `template: quote`
13. **Common questions** — `template: faq`
14. **Timeline of evolution** — `template: timeline`
15. **Production checklist** — `template: checklist`
16. **Key Takeaways** — auto-inserted from `takeaways: [...]`
17. **Glossary** — auto-inserted from `glossary: [...]`
18. **Closing CTA** — auto from `closing` block

### Step 4 — Render
```bash
python3 scripts/generate.py examples/<topic>_outline.json assets/portrait.png <output.pdf>
```

For lint only:
```bash
python3 scripts/generate.py examples/<topic>_outline.json --lint
```

### Step 5 — Verify
Convert to JPEGs (`pdftoppm -r 75 -jpeg`) and Read 4-5 representative pages (cover, an info-dense page, a code page, takeaways, closing) to confirm layout.

### Step 6 — Deliver
Copy the PDF to outputs root and present it via `present_files` or a `computer://` link.

## Template reference

### Original 7
- **features** — `{items: [{icon, text}]}` — 4-6 cards
- **callout** — `{text, paragraphs?, check?}`
- **code** — `{code, after?}`
- **compare** — `{left:{title,items}, right:{title,items}}`
- **table** — `{headers:[...], rows:[[...]]}`
- **checklist** — `{items: ["bold-allowed HTML"]}` — 6-8
- **diagram** — `{svg: "<svg viewBox=...>...</svg>"}`

### New in v3
- **steps** — `{items: [{n?, title, body}]}` — sequential, arrows between
- **stats** — `{items: [{value, label, sublabel?}]}` — 3-4 big numbers
- **quote** — `{text, who, role?}`
- **faq** — `{qas: [{q, a}]}`
- **timeline** — `{events: [{date, title, body?}]}`
- **anatomy** — `{svg, callouts: [{n, label}]}` — image with numbered legend
- **terminal** — `{lines: [{prompt?, cmd, out?}]}`
- **section_divider** — `{label, title, subtitle?}` — full-page chapter break (no numbered header)
- **agenda** — `{items: [{n?, title, page?}]}`
- **myth_vs_reality** — `{pairs: [{myth, reality}]}`

### Special end-of-deck pages (auto-inserted before closing)
- **takeaways** at root: `"takeaways": ["sentence 1", "sentence 2", ...]` (5-7 items)
- **glossary** at root: `"glossary": [{"term": "...", "def": "..."}, ...]` (8-12 terms)

## Files

- `scripts/generate.py` — engine + linter (`--lint`)
- `scripts/prep_photo.py` — background-remove a real photo (uses `rembg` if installed)
- `assets/portrait.{png,svg}` — default author headshot
- `examples/mcp_outline.json` — full reference outline (Model Context Protocol topic, demos every template)

## Dependencies

```bash
pip install weasyprint cairosvg --break-system-packages
pip install rembg pillow --break-system-packages   # optional, for prep_photo.py
```

System: `poppler-utils` for the optional preview step (`pdftoppm`).

## Brand (do not change without user approval)

- Background: `#FCEDED` (cream)
- Accent: `#8B0F2A` (deep maroon) and `#6E0B22` (darker maroon shadow)
- Ink: `#0F2A47` (navy) and `#2f4156` (soft navy)
- Code: `#0E1B2C` background, `#E6EDF3` foreground
- Terminal: `#0a1628` background, `#7ee787` prompt
- Page size: 1240 × 1600 px (LinkedIn carousel ratio)
