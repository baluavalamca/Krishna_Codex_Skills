# HTML Generation Rules

## Goal
Generate responsive, accessible, interactive slide decks.

## Required Features
- Responsive 16:9 slide viewport
- Theme support via CSS variables
- Previous/next buttons
- Keyboard navigation
- Fullscreen support
- Slide progress indicator
- Slide numbers
- Optional speaker notes
- Optional voice read-out using browser SpeechSynthesis API
- Safe margins
- No text clipping
- No content overflow without scroll/split

## Layout Rules
- Use CSS Grid/Flexbox.
- Use `clamp()` for font sizes.
- Avoid fixed heights for content-heavy panels.
- Use internal scroll only when needed.
- Split dense content into multiple slides.
- Keep controls compact and non-intrusive.

## Voice Rules
- Narration must be user-triggered.
- Do not autoplay audio.
- Read slide title, main text, and notes if enabled.
- Provide stop/pause or stop behavior.

## Keyboard Rules
- Right/Space: next slide
- Left: previous slide
- Home: first slide
- End: last slide
- F: fullscreen
- T: theme toggle
- R: read current slide
- Esc: stop narration/exit fullscreen where applicable
