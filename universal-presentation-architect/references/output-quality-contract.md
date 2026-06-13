# Output Quality Contract

Use this before delivering any generated presentation artifact.

## Required Checks
- The deliverable matches the requested output type.
- The audience, depth, and tone match the design brief.
- The selected lead role matches the user's concept and audience.
- If another skill was used, its domain output has been transformed into presentation-ready narrative instead of copied raw.
- Every slide has one main message.
- Slide titles are meaningful and action-oriented when appropriate.
- Layout uses safe margins and consistent spacing.
- H1, H2, H3, body text, bullets, captions, and footers have visible spacing between them; headings must not visually merge with body copy.
- Cards, panels, diagrams, and controls have sufficient internal padding and external gaps for comfortable reading.
- No visible text overflow, clipping, cropped icons, or unreadably small text.
- Multi-slide decks vary layout archetypes by slide intent instead of repeating the same card-grid pattern across consecutive slides.
- Concept-specific vectors, diagrams, or icons support the explanation and do not replace readable content.
- Downloaded emoji or icon assets have local storage, source URL, license notes, and attribution when required.
- Charts have labels, units, time period, and a clear insight.
- Diagrams have labels, direction, and boundaries.
- Speaker notes exist when requested and do not duplicate slide text.
- Sources or assumptions are documented for researched, current, or data-heavy content.
- Preview, beta, experimental, development, deprecated, or concept-note information is labeled and not presented as stable.
- Technical concept decks include glossary and interview Q&A with answers appendix slides unless explicitly scoped out.
- Technical code samples appear only for technical concepts when user input, files, APIs, SDKs, CLI/config references, or official docs justify them; non-technical and strategy-only decks do not include decorative code blocks.
- Code/config samples are short, readable, source-backed when making factual API/framework claims, and explained with purpose, input, output, and runtime context.

## File-Specific Checks
- PPTX: editable where practical, consistent theme, readable charts, no off-slide objects.
- PDF: pages render correctly, fonts are embedded or visually stable, no clipped content.
- HTML: buttons, keyboard navigation, fullscreen or presentation-mode fallback, progress, responsive layout, all-slide overview when present, and optional narration/status handling work.

## Final Response Contract
Report:
- Output file path
- Source data or research basis
- Validation performed
- Known limitations
- How to open or use the deliverable
