# HTML Deck Standards

Use these standards when generating or reviewing `html/index.html`.

## Stack

Default v1 stack:

- HTML5, CSS3, and vanilla JavaScript
- Reveal.js for presentation runtime
- Mermaid.js for diagrams
- Prism.js for syntax highlighting and copy buttons
- Lucide icons only when icons materially improve controls

Use a single HTML file for the first prototype. Mention Vite only as a production upgrade path.

Starter: when `manifest.json` and module folders exist, generate the first deck with `scripts/build_deck_from_modules.py <artifact_dir>`. Copy `assets/reveal-single-file-template.html` into `html/index.html` only for a manual one-off prototype without module folders.

## Reveal.js

- Include Reveal.js CSS, theme CSS, and JS from a CDN for prototypes.
- Structure slides inside `.reveal .slides`.
- Initialize with `Reveal.initialize({...})`.
- Register only needed plugins, such as notes, search, markdown, or highlight.
- Keep keyboard navigation enabled.
- Use Reveal's built-in progress support or an equivalent custom progress bar.
- For PDF export, document browser print mode with `?print-pdf` and print to PDF.
- When automated export is requested, use `scripts/export_reveal_deck.mjs` after render validation passes.

## Mermaid

- Include Mermaid from a CDN for prototypes.
- Initialize after page load with `mermaid.initialize({ startOnLoad: false, securityLevel: "strict" })` unless there is a clear reason to relax security.
- Render diagrams with `mermaid.run()` or by targeting `.mermaid` elements after Reveal initializes.
- Re-run or refresh Mermaid rendering when slides become visible if hidden-slide rendering causes sizing problems.
- Prefer simple labels, consistent direction, captions, and separate diagrams over one overcrowded diagram.
- Run `scripts/validate_artifacts.py <artifact_dir>` to catch unsupported diagram starts and empty Mermaid blocks before browser rendering.
- Run `scripts/validate_mermaid_render.mjs <artifact_dir> --out <artifact_dir>/exports/images` for real Mermaid browser parse/render validation.

## Prism

- Include Prism core, the needed language components, Toolbar plugin, and Copy to Clipboard plugin when code copy buttons are required.
- Use `<pre><code class="language-...">` for code blocks.
- Add clear language labels where useful.
- Keep horizontal scrolling for long lines and avoid wrapping code into unreadable shapes.

## Required Controls

Every final deck should include:

- theme toggle for dark and light modes
- previous and next controls if default Reveal controls are hidden or restyled
- progress indicator
- table of contents or slide overview navigation
- search within slides
- code copy buttons
- glossary search or filter
- interview question accordions with expand and collapse behavior
- keyboard navigation
- visible focus states

## Layout and Visual Design

- Use CSS variables for theme tokens.
- Use system fonts unless the user provides brand fonts.
- Keep text large enough for projection and mobile viewing.
- Use cards for repeated items, glossary terms, interview questions, and callouts. Do not nest cards inside cards.
- Use subtle borders and shadows. Avoid pure black backgrounds, pure white long-form text, heavy neon, and crowded slide layouts.
- Keep one idea per slide and move details into speaker notes or expandable blocks.
- Respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```

## Accessibility

- Use semantic headings in each slide.
- Add `aria-label` values to icon-only controls.
- Preserve visible focus outlines.
- Ensure sufficient color contrast in both themes.
- Provide captions or nearby explanations for diagrams.
- Add alt text for meaningful images.
- Keep touch targets large enough on mobile.

## Performance

- Avoid heavy UI frameworks for single-file prototypes.
- Load only the libraries needed by the deck.
- Prefer SVG, Mermaid, CSS, and structured HTML over large raster images.
- Lazy load large images if used.
- Keep animations small and purposeful.

## Render Validation

Run:

```bash
node scripts/validate_mermaid_render.mjs path/to/artifact-dir --out path/to/exports/images
node scripts/validate_html_deck.mjs path/to/html/index.html --out path/to/exports/images
```

The Mermaid check validates diagram parsing/rendering. The deck render check opens desktop and mobile viewports, captures screenshots, reports console/page errors, checks that Reveal is live, and flags visible overflow. If Playwright is unavailable, report the exact runtime blocker and still run `validate_artifacts.py`.
