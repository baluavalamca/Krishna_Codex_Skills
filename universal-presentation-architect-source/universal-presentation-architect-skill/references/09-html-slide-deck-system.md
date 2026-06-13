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

## Responsive Rules
- Use CSS grid/flexbox.
- Use clamp() for font sizes.
- Avoid fixed heights for content-heavy panels.
- Use safe margins.
- Avoid absolute positioning except for badges/nav.
- Allow internal scrolling or split long content.
- Test desktop, laptop, tablet, and mobile layouts.
