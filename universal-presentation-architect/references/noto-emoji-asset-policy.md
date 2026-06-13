# Noto Emoji Asset Policy

Use this reference when emojis would improve slides, HTML decks, documents, dashboards, learning modules, or apps.

## When To Use
- Use emoji assets only when they improve clarity, scanning, emotion, status recognition, or visual polish.
- Prefer concept-relevant usage: warning, success, idea, search, chart, robot/agent, tool, security, time, money, learning, or celebration.
- Do not fill slides with decorative emojis. One strong emoji can support a concept; many emojis can weaken readability.
- Store downloaded assets locally in the project output folder, usually `assets/emoji/` or the deck/app asset folder.
- Record source, license, asset filename, retrieval date, and attribution requirement in the asset metadata or license log.

## Source Priority
1. Existing local project assets.
2. Official Google Noto Emoji repository for static SVG/PNG/font assets: `https://github.com/googlefonts/noto-emoji`
3. Official Noto Emoji Animation page for animated assets: `https://googlefonts.github.io/noto-emoji-animation/`
4. Third-party aggregators only when they clearly display per-asset license and attribution requirements.

## Format Selection
- SVG: best for static icons in HTML decks, docs, PDFs, and slides when scalability and crisp rendering matter.
- PNG: use when a tool cannot preserve SVG well or when the deck/export workflow needs raster images.
- Lottie/WebP/GIF-style animated assets: use only when animation supports explanation or delight and the target output supports motion.
- Font assets: use only when typography/font rendering is the goal; do not embed a full emoji font for one or two visual assets.

## Licensing Baseline
As of the last verification on 2026-05-13:
- The Google Noto Emoji repository says emoji fonts under `fonts/` are under the SIL Open Font License 1.1.
- The Google Noto Emoji repository says tools and most image resources are under the Apache License 2.0.
- The repository notes flag images under `third_party/region-flags` are public domain or otherwise exempt from copyright.
- Animated Noto Emoji assets are commonly presented as CC BY 4.0, which requires attribution. Check the specific asset page or official/source package before public or commercial delivery.

Important: licensing can change by asset, package, branch, or distributor. Re-check the source license when downloading assets for public, client, or commercial deliverables.

## Attribution Rule
For public, client, or commercial outputs:
- Include attribution when required by the asset license.
- For animated Noto Emoji under CC BY 4.0, include a compact attribution in a credits/source slide, README, about dialog, footer, or license appendix.
- Example attribution pattern: `Animated emoji asset from Google Noto Emoji Animation, licensed under CC BY 4.0.`
- For Apache 2.0 static image resources, preserve license notices where required and record the source in the asset log.
- For OFL font assets, follow OFL rules and avoid implying endorsement.

## Download And Storage Rule
When an emoji is needed:
1. Decide whether static or animated format is appropriate.
2. Verify source URL and license.
3. Download only the needed asset, not the whole collection, unless the user requests a reusable asset pack.
4. Store it locally under the current output/project folder, for example `generated-docs/<deck>/assets/emoji/`.
5. Use deterministic names such as `emoji-warning-noto-static.svg` or `emoji-idea-noto-animated.webp`.
6. Add metadata using `templates/asset-metadata-template.json` or `visual-assets/license-records/asset-source-log-template.csv`.
7. In self-contained HTML decks, embed small SVG assets inline only when license and attribution requirements are still preserved.

## Output-Specific Guidance
- HTML slides/apps: prefer SVG for static assets; use WebP/Lottie/GIF only when animation is purposeful and reduced-motion behavior is respected.
- PPTX: prefer PNG/SVG depending on tool support; keep assets editable or high-resolution enough for export.
- PDF: prefer SVG or high-resolution PNG; do not depend on animation.
- Docs: use static SVG/PNG and include attribution in references or appendix.

## Quality Rules
- Emojis must match the deck theme and concept; recolor only when the license and format allow it.
- Keep emoji sizing consistent with nearby icons.
- Do not let emoji assets replace explanatory labels.
- Verify no clipping, pixelation, unreadable animation, or distracting motion.
- Respect `prefers-reduced-motion` in HTML outputs when animated emoji is used.

## Official Source Notes
- Google Noto Emoji repository README: `https://github.com/googlefonts/noto-emoji`
- Noto Emoji Animation page: `https://googlefonts.github.io/noto-emoji-animation/`
- CC BY 4.0 license reference: `https://creativecommons.org/licenses/by/4.0/`
- Apache License 2.0 reference: `https://www.apache.org/licenses/LICENSE-2.0`
- SIL OFL 1.1 reference: `https://openfontlicense.org/`
