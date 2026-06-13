# Asset Generation Rules

## Workflow
1. Identify required visuals from slide plan.
2. Search existing asset library.
3. Reuse or recolor existing assets.
4. Generate/download only missing assets.
5. Store in the correct folder.
6. Create or update asset metadata.
7. Verify license/source notes for non-generated assets.

## SVG Icon Prompt Pattern
Create a clean SVG icon for a presentation.
Icon topic: [topic]
Meaning: [meaning]
Style: simple outline icon
Canvas: 64x64
Stroke: consistent medium stroke
Color: currentColor or theme accent
Background: transparent
No text, gradients, or shadows.
Return valid SVG only.

## 3D Emoji Prompt Pattern
Create a high-quality 3D emoji-style visual for a presentation.
Concept: [concept]
Emotion: [emotion]
Use case: [slide use]
Style: friendly modern 3D emoji
Background: transparent
Lighting: soft studio lighting
No text, watermark, or clutter.

## Fallbacks
- If SVG is unreliable, use native shapes.
- If 3D emoji is too distracting, use simple SVG icon.
- If AI image text is poor, remove text and add editable text in slides.
