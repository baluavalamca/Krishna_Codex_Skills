# Visual Asset System

## Asset Types
- SVG icons
- Vector illustrations
- PowerPoint shapes
- 3D emojis
- Noto Emoji static and animated assets
- 3D icons
- Diagrams
- Charts
- Screenshots
- Backgrounds
- Logos
- AI-generated visuals

## Recommended Formats
- SVG: icons, logos, simple illustrations
- PPT shapes: editable diagrams, cards, flows
- PNG: 3D emojis, screenshots, complex illustrations
- Native charts: editable data charts
- GIF/MP4: animation when needed
- HTML/Lottie: web slide animations when useful

## Asset Folder Structure
visual-assets/
- icons-svg/
- illustrations-svg/
- 3d-emojis/
- 3d-icons/
- diagram-components/
- dashboard-components/
- finance-market-assets/
- backgrounds/
- license-records/

## Naming Convention
[type]-[topic]-[meaning]-[style]-[color].[format]

Examples:
- icon-ai-model-outline-cyan.svg
- icon-api-gateway-outline-blue.svg
- emoji-market-bull-positive-3d.png
- diagram-arrow-cyan-right.svg

## Reuse Logic
1. Identify visual meaning.
2. Search existing asset library.
3. Reuse exact match.
4. Reuse/recolor similar match.
5. Generate/download only if missing.
6. Save to correct folder.
7. Add metadata and license notes.

## Emoji Asset Rule
When emojis are useful for slides, HTML decks, docs, dashboards, or apps, use them as meaningful visual support rather than decoration.

For Noto Emoji assets, load `references/noto-emoji-asset-policy.md` before downloading or embedding assets. Prefer static SVG/PNG for decks, PDFs, and documents. Use animated WebP/GIF/Lottie-style assets only when motion improves the explanation and the output supports animation.

Store downloaded emoji assets in the project output asset folder, record source/license metadata, and include attribution when required.

## Vector Style Selection Rule
Choose vector styles from the concept intent, not from a generic decoration library. Every major concept slide should have a clear visual job: orient, compare, sequence, isolate a boundary, trace a path, score a decision, or summarize terms.

Preferred slide archetypes:
- Intro identity: one strong symbol, title field, and subtle contextual vector.
- Problem map: central pain point with surrounding constraints, risks, or symptoms.
- Architecture stack: layered planes, services, boundaries, and ownership zones.
- Boundary map: trust zones, control points, contracts, and handoff lines.
- Trace path: ordered request, event, telemetry, or decision flow.
- Scorecard: readiness, risk, maturity, or trade-off ratings.
- Decision matrix: options, criteria, and consequences.
- Roadmap: phased adoption, maturity ladder, or release path.
- Glossary board: term clusters with compact definitions.
- Q&A board: interview or review questions with direct answers.
- Code sample panel: short technical snippet plus purpose, input/output, and runtime context.

Vector implementation guidance:
- Use inline SVG, editable shapes, or self-contained diagram components when the deck must travel without external assets.
- Match vectors to the concept domain: agent topics need traces, tools, guardrails, state, and trust boundaries; cloud topics need topology and responsibility maps; finance topics need market structure and signal cards.
- Vary the visual rhythm across consecutive slides. Do not repeat the same card grid when a stack, path, map, matrix, or scorecard explains the idea better.
- Keep vectors subordinate to learning: labels must remain readable, content must not depend on hover, and decorative motion must respect reduced-motion settings.

## Asset Metadata
Use templates/asset-metadata-template.json for each asset or batch.

## Free Asset Sources to Consider
- Tabler Icons
- Bootstrap Icons
- Feather Icons
- Iconbuddy
- unDraw
- Open Doodles
- Microsoft Fluent Emoji
- Microsoft Fluent Animated Emoji
- Google Noto Emoji
- Google Noto Emoji Animation

Always verify license before commercial/client use.
