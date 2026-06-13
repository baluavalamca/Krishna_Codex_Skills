# HTML Slide Deck System

## Purpose
Generate interactive browser-based slide decks using the same design principles as PowerPoint.

## Required Features
- Responsive 16:9 slide layout
- Theme support
- Dark/light/theme switching when useful
- Previous/next buttons
- Keyboard navigation
- Full-screen mode
- Slide progress indicator
- Slide number
- Speaker notes support
- Optional voice read-out/narration
- Safe margins
- No clipping
- No text overflow
- Reusable CSS variables and components
- Mobile/tablet/desktop support

## Recommended Folder Structure
html-slide-deck/
- index.html
- README.md
- assets/
- css/base.css
- css/themes.css
- css/components.css
- css/responsive.css
- js/navigation.js
- js/narration.js
- js/fullscreen.js
- js/theme-toggle.js

## Single-File Mode
For quick sharing, generate one `index.html` with embedded CSS and JS.

## Keyboard Shortcuts
- Right/Space: next
- Left: previous
- Home: first
- End: last
- F: fullscreen
- T: toggle theme
- R: read current slide
- Esc: exit fullscreen or stop narration

## Narration
Use browser SpeechSynthesis API. Read title, main content, and speaker notes if enabled. Narration must be user-triggered, never autoplay.

## Slide Visual Variety Rule
HTML decks must not feel like the same slide repeated with different text. Assign each major slide a layout archetype based on concept intent:
- Intro or recap: hero focus, compact takeaway, or source-backed summary.
- Problem/context: problem map, constraint constellation, or before/after comparison.
- Architecture/execution: layer stack, topology map, swimlane, or control-plane/execution-plane split.
- Security/governance: trust boundary, guardrail placement, approval gate, or risk matrix.
- Observability/flow: trace path, event timeline, span map, or lifecycle chain.
- Decisions/maturity: scorecard, decision matrix, maturity roadmap, or trade-off board.
- Appendix: glossary board, Q&A board, source appendix, or code sample panel.

Use visible variety across adjacent slides while preserving a single theme, typography system, control model, and evidence style.

## HTML Code Sample Pattern
Use code blocks only when the technical concept needs them. A code sample slide should contain:
- A short `pre > code` block with wrapping or horizontal overflow protection.
- A label for language or config type when useful.
- A nearby explanation of purpose, input, output, and runtime context.
- Source notes when the snippet reflects official API/framework behavior.
- No secrets, private endpoints, large boilerplate, or destructive commands without explicit safety framing.

## Visual Archetype Components
For self-contained HTML decks, prefer reusable CSS/SVG components:
- `.visual-map` for problem, boundary, topology, and architecture views.
- `.trace-path` for ordered execution, observability, and lifecycle flows.
- `.scorecard` or `.decision-matrix` for readiness and trade-off slides.
- `.roadmap-line` for maturity and implementation sequencing.
- `.glossary-board` and `.qa-board` for appendix slides.
- `.code-sample` and `.code-callouts` for technical code/config slides.

## Responsive Rules
- Use CSS grid/flexbox.
- Use clamp() for font sizes.
- Avoid fixed heights for content-heavy panels.
- Use safe margins.
- Avoid absolute positioning except for badges/nav.
- Allow internal scrolling or split long content.
- Test desktop, laptop, tablet, and mobile layouts.
