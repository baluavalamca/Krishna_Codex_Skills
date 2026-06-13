# Dark Liquid Glass Multi-Color Gradient Theme

## 1. Theme Name

**Dark Liquid Glass Gradient Theme**

A premium presentation and UI theme inspired by black glassmorphism, liquid glossy gradients, floating 3D objects, neon highlights, and high-contrast readability.

This theme is suitable for:

- AI and SaaS presentations
- Product pitch decks
- Market dashboards
- Technical architecture decks
- Portfolio websites
- Landing pages
- Executive reports
- Financial analytics slides
- Modern HTML slide decks

---

## 2. Core Design Direction

The theme should feel:

- **Premium**: deep black background, subtle glass cards, refined shadows
- **Modern**: neon accents, smooth gradients, liquid glow effects
- **Readable**: strong white text contrast, clear hierarchy, large typography
- **Dynamic**: soft colorful light waves, depth, floating 3D elements
- **Professional**: accents used with discipline, not everywhere

Main visual formula:

> **Deep black canvas + transparent glass cards + liquid multi-color gradients + purple brand color + lime green highlights + coral attention color + cyan technical support color.**

---

## 3. Color System

### 3.1 Background Colors

| Purpose | Color | Usage |
|---|---:|---|
| Deep page background | `#050507` | Main slide or website background |
| Soft dark panel | `#0D0F14` | Large sections, inner panels, content blocks |
| Elevated card base | `#11131A` | Cards, pricing boxes, feature boxes |
| Dark glass overlay | `rgba(255, 255, 255, 0.06)` | Glassmorphism panels |
| Strong glass overlay | `rgba(255, 255, 255, 0.10)` | Important glass cards |
| Hover glass overlay | `rgba(255, 255, 255, 0.14)` | Hover/active cards |

**Rule:** Avoid pure `#000000` as the only background. Use near-black colors like `#050507` and `#0D0F14` so shadows, borders, and glass effects remain visible.

---

### 3.2 Front-End Text Colors

| Purpose | Color | Usage |
|---|---:|---|
| Primary text | `#F7F8FA` | Main headings, titles, important text |
| Secondary text | `#B8BCC7` | Descriptions, subtitles, body copy |
| Muted text | `#7E8492` | Labels, captions, slide numbers |
| Disabled text | `#565B66` | Disabled states only |
| Inverted dark text | `#050507` | Text on bright lime/yellow buttons |

**Rule:** Main content should mostly use white and soft gray. Neon colors should highlight meaning, not replace readable text.

---

### 3.3 Accent Colors

| Accent | Color | Role |
|---|---:|---|
| Primary purple | `#7C4DFF` | Brand, titles, buttons, active cards |
| Neon lime | `#A8FF00` | Key metrics, success, active states, progress |
| Coral red | `#FF4F64` | Warnings, attention, negative movement, hot spots |
| Cyan | `#22D3EE` | Technical diagrams, links, connectors, neutral info |
| Gold | `#FACC15` | Premium, ranking, achievements, special highlights |
| Soft silver | `#B8BCC7` | Neutral UI, borders, typography support |

---

## 4. When to Use Which Color

### Purple `#7C4DFF`

Use purple for the main brand identity.

Best for:

- Slide titles and section titles
- Primary buttons
- Active navigation items
- Selected pricing cards
- Main icons
- Slide progress indicator
- Brand glow effects

Avoid using purple for every metric or chart line. It should represent the theme identity.

---

### Lime Green `#A8FF00`

Use lime green as the sharp highlight color. This is the color that gives the theme a unique tech-glass energy.

Best for:

- Important numbers
- Positive growth
- Success checks
- Active sliders
- Progress lines
- KPI highlights
- “Copy”, “Start”, “Run”, or “Success” actions
- Market upward movement

Use sparingly. Lime green is powerful on black and can become noisy if overused.

---

### Coral Red `#FF4F64`

Use coral red for attention and contrast.

Best for:

- Warnings
- Negative numbers
- Risk indicators
- Error states
- Important callouts
- Hot spots on 3D objects
- Urgent labels

Do not use coral as the primary text color for long content.

---

### Cyan `#22D3EE`

Use cyan for technical and informational clarity.

Best for:

- Architecture diagrams
- Flow arrows
- Links
- Connectors
- Data pipelines
- Secondary icons
- Neutral data points
- Technical badges

Cyan is excellent for cloud, AI, engineering, and architecture slides.

---

### Gold `#FACC15`

Use gold only for premium or achievement moments.

Best for:

- Awards
- Ranking
- Premium plan label
- Executive summary highlights
- Milestones
- “Best choice” badges

Avoid mixing too much gold with lime green in the same area because both are bright.

---

## 5. Recommended Color Hierarchy

Use this hierarchy for clean and professional slides:

1. **Background:** deep black
2. **Content:** white and soft gray
3. **Primary identity:** purple
4. **Important highlight:** lime green
5. **Attention/risk:** coral red
6. **Technical support:** cyan
7. **Premium/award:** gold

Simple rule:

> 70% black and dark surfaces, 20% white/gray text, 10% accent colors.

---

## 6. CSS Theme Variables

```css
:root {
  /* Backgrounds */
  --bg-deep: #050507;
  --bg-panel: #0D0F14;
  --bg-card: #11131A;

  /* Glass surfaces */
  --glass-soft: rgba(255, 255, 255, 0.06);
  --glass-medium: rgba(255, 255, 255, 0.10);
  --glass-strong: rgba(255, 255, 255, 0.14);
  --glass-border: rgba(255, 255, 255, 0.16);
  --glass-border-strong: rgba(255, 255, 255, 0.28);

  /* Text */
  --text-primary: #F7F8FA;
  --text-secondary: #B8BCC7;
  --text-muted: #7E8492;
  --text-disabled: #565B66;
  --text-on-bright: #050507;

  /* Accent colors */
  --accent-purple: #7C4DFF;
  --accent-lime: #A8FF00;
  --accent-coral: #FF4F64;
  --accent-cyan: #22D3EE;
  --accent-gold: #FACC15;

  /* Shadows and glow */
  --shadow-soft: 0 20px 60px rgba(0, 0, 0, 0.45);
  --shadow-strong: 0 30px 90px rgba(0, 0, 0, 0.65);
  --glow-purple: 0 0 36px rgba(124, 77, 255, 0.45);
  --glow-lime: 0 0 34px rgba(168, 255, 0, 0.35);
  --glow-coral: 0 0 34px rgba(255, 79, 100, 0.35);
  --glow-cyan: 0 0 34px rgba(34, 211, 238, 0.35);

  /* Layout */
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 32px;
  --radius-pill: 999px;
}
```

---

## 7. Liquid Glossy Gradient Effects

### 7.1 Main Liquid Background

Use soft, blurred, flowing gradient waves over a dark background.

```css
.liquid-bg {
  background:
    radial-gradient(circle at 12% 18%, rgba(124, 77, 255, 0.28), transparent 28%),
    radial-gradient(circle at 78% 16%, rgba(255, 79, 100, 0.22), transparent 30%),
    radial-gradient(circle at 72% 86%, rgba(168, 255, 0, 0.18), transparent 28%),
    radial-gradient(circle at 18% 82%, rgba(34, 211, 238, 0.18), transparent 30%),
    linear-gradient(135deg, #050507 0%, #090A10 45%, #050507 100%);
}
```

### 7.2 Glossy Liquid Wave Overlay

Use this effect as a decorative background layer, not behind dense text.

```css
.liquid-wave {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(115deg,
      transparent 0%,
      rgba(124, 77, 255, 0.14) 24%,
      rgba(255, 79, 100, 0.18) 42%,
      rgba(34, 211, 238, 0.14) 62%,
      rgba(168, 255, 0, 0.12) 78%,
      transparent 100%);
  filter: blur(34px);
  opacity: 0.75;
}
```

### 7.3 Premium Gloss Highlight

```css
.gloss-highlight {
  background:
    linear-gradient(135deg,
      rgba(255, 255, 255, 0.20),
      rgba(255, 255, 255, 0.04) 45%,
      rgba(255, 255, 255, 0.10));
}
```

---

## 8. Glassmorphism Components

### 8.1 Glass Card

```css
.glass-card {
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.12),
    rgba(255, 255, 255, 0.045)
  );
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 24px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
}
```

### 8.2 Active Glass Card

```css
.glass-card-active {
  background: linear-gradient(
    135deg,
    rgba(124, 77, 255, 0.20),
    rgba(255, 255, 255, 0.08)
  );
  border: 1px solid rgba(124, 77, 255, 0.42);
  box-shadow: 0 0 40px rgba(124, 77, 255, 0.28);
}
```

### 8.3 KPI Card

```css
.kpi-card {
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 20px;
  padding: 20px;
}

.kpi-number-positive {
  color: var(--accent-lime);
  text-shadow: 0 0 24px rgba(168, 255, 0, 0.35);
}

.kpi-number-negative {
  color: var(--accent-coral);
  text-shadow: 0 0 24px rgba(255, 79, 100, 0.35);
}
```

---

## 9. Presentation Slide Guidelines

### 9.1 Slide Canvas

Recommended size:

- **16:9 widescreen**
- PowerPoint: 13.333 x 7.5 inches
- HTML slides: 1920 x 1080 design baseline

Slide background:

```css
.slide {
  background: var(--bg-deep);
  color: var(--text-primary);
  border-radius: 28px;
  overflow: hidden;
}
```

### 9.2 Safe Margins

Use generous spacing:

- Minimum slide margin: **56px**
- Preferred slide margin: **72px**
- Minimum gap between cards: **20px**
- Do not place text, icons, or charts too close to the edge

### 9.3 Layout Rhythm

Use clear layouts:

- Hero slide: large text left, 3D object right
- Agenda: numbered cards with icons
- KPI slide: metric left, chart right
- Features: 3 or 4 glass cards
- Roadmap: horizontal timeline
- Pricing: 3 cards with one active card
- Thank you: contact left, 3D object right

---

## 10. Typography System

Recommended fonts:

```css
font-family: Inter, Poppins, Segoe UI, Roboto, Arial, sans-serif;
```

### Font Sizes for Slides

| Element | Size |
|---|---:|
| Hero title | 64–86px |
| Slide title | 40–54px |
| Section title | 30–38px |
| Card title | 22–28px |
| Body text | 18–24px |
| Caption | 14–16px |
| KPI number | 48–72px |

### Typography Rules

- Use **bold headings** and **medium body text**.
- Avoid thin fonts on black backgrounds.
- Keep paragraphs short.
- Prefer 1–2 lines per content block.
- Do not use neon colors for long paragraphs.

---

## 11. Button System

### Primary Button

Use purple for primary actions.

```css
.btn-primary {
  background: linear-gradient(135deg, #7C4DFF, #5B22FF);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 14px;
  padding: 14px 24px;
  font-weight: 700;
  box-shadow: 0 18px 44px rgba(124, 77, 255, 0.36);
}
```

### Success Button

Use lime for successful or action-complete states.

```css
.btn-success {
  background: linear-gradient(135deg, #A8FF00, #6EE700);
  color: #050507;
  border-radius: 14px;
  padding: 14px 24px;
  font-weight: 800;
  box-shadow: 0 18px 44px rgba(168, 255, 0, 0.28);
}
```

### Warning Button

Use coral only for warning or important attention actions.

```css
.btn-warning {
  background: linear-gradient(135deg, #FF4F64, #FF7A59);
  color: #FFFFFF;
  border-radius: 14px;
  padding: 14px 24px;
  font-weight: 800;
  box-shadow: 0 18px 44px rgba(255, 79, 100, 0.30);
}
```

---

## 12. Chart and Data Visualization Colors

Use this chart order:

1. Lime green `#A8FF00` for positive growth or main value
2. Purple `#7C4DFF` for primary series
3. Cyan `#22D3EE` for comparison series
4. Coral `#FF4F64` for negative/risk series
5. Gold `#FACC15` for premium/special benchmark
6. Gray `#B8BCC7` for baseline/reference

### Chart Rules

- Use dark chart panels.
- Keep grid lines subtle: `rgba(255,255,255,0.08)`.
- Avoid more than 4 active chart colors on one slide.
- Use lime only when a number is important or positive.
- Use coral only when the meaning is negative, risk, decline, or warning.

---

## 13. Icon Color Rules

| Icon Type | Color |
|---|---:|
| Brand / main feature | Purple |
| Success / active / complete | Lime |
| Warning / risk / error | Coral |
| Technical / data / link | Cyan |
| Premium / award | Gold |
| Neutral / inactive | Soft gray |

Use circular icon containers with translucent backgrounds:

```css
.icon-circle {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.14);
}
```

---

## 14. 3D Object Style

Use 3D objects carefully as visual anchors.

Recommended style:

- Dark graphite materials
- Glossy reflections
- Coral or purple accent pieces
- Soft shadows
- Slight floating effect
- No clutter behind main text

Good objects for this theme:

- Keyboard
- Headphones
- Stylus/pen
- Glass cubes
- Abstract liquid blobs
- Dashboard panels
- Floating cards
- Technical nodes

Avoid:

- Too many objects in one slide
- Objects covering text
- Bright objects behind body copy
- Low-resolution cutouts

---

## 15. Accessibility and UI/UX Principles

### Contrast

- Primary text must be high contrast on black.
- Use `#F7F8FA` for important text.
- Avoid muted gray for important content.
- Do not place white text over bright gradient areas without a dark overlay.

### Readability

- Keep body text large enough for presentations.
- Avoid paragraphs longer than 2–3 lines.
- Prefer visual grouping: cards, badges, columns, timelines.

### Visual Hierarchy

Every slide should have:

1. One main message
2. One clear title
3. One primary visual focus
4. Supporting cards or metrics
5. Controlled accent usage

### Color Discipline

Do not use all accent colors equally. Use color by meaning.

Recommended usage ratio:

- Purple: 45% of accent usage
- Lime: 25% of accent usage
- Cyan: 15% of accent usage
- Coral: 10% of accent usage
- Gold: 5% of accent usage

### Motion and Animation

For HTML slides:

- Use slow gradient movement
- Use subtle card fade-in
- Use gentle floating animation for 3D objects
- Avoid fast flashing neon effects
- Keep animations professional and calm

---

## 16. Example HTML Body Background

```css
body {
  margin: 0;
  background:
    radial-gradient(circle at 10% 20%, rgba(124, 77, 255, 0.24), transparent 26%),
    radial-gradient(circle at 90% 18%, rgba(255, 79, 100, 0.18), transparent 28%),
    radial-gradient(circle at 80% 90%, rgba(168, 255, 0, 0.14), transparent 26%),
    radial-gradient(circle at 15% 85%, rgba(34, 211, 238, 0.14), transparent 30%),
    #050507;
  color: #F7F8FA;
  font-family: Inter, Poppins, Segoe UI, Roboto, Arial, sans-serif;
}
```

---

## 17. Example Slide Component

```css
.slide-card {
  position: relative;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.10),
    rgba(255, 255, 255, 0.035)
  );
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 28px;
  padding: 40px;
  box-shadow: 0 28px 84px rgba(0, 0, 0, 0.55);
  backdrop-filter: blur(24px);
  overflow: hidden;
}

.slide-card::before {
  content: "";
  position: absolute;
  inset: -40%;
  background: linear-gradient(
    120deg,
    transparent,
    rgba(124, 77, 255, 0.16),
    rgba(34, 211, 238, 0.10),
    transparent
  );
  transform: rotate(12deg);
  pointer-events: none;
}
```

---

## 18. Slide Type Guidelines

### Title Slide

Use:

- Deep black background
- Big white title
- Purple keyword highlight
- One lime green KPI badge
- 3D object on right
- Liquid gradient waves behind objects only

### Agenda Slide

Use:

- Glass list card
- Purple for current step
- Lime for active/complete step
- Cyan for neutral technical step
- Coral for risk/problem step

### Market / KPI Slide

Use:

- Lime green for main number and growth chart
- White for labels
- Muted gray for supporting text
- Coral only for negative movement

### Feature Slide

Use:

- Purple for primary feature
- Cyan for technical feature
- Lime for success/export feature
- Coral for speed/attention feature

### Roadmap Slide

Use:

- Purple for start
- Cyan for development
- Coral for beta/risk/testing
- Lime for launch/success

### Pricing Slide

Use:

- Purple for selected plan
- Lime for CTA or positive checks
- Gold for “Popular” or premium badge
- Gray for inactive features

### Thank You Slide

Use:

- Minimal text
- Purple and coral gradient glow
- Contact icons in cyan or purple
- One 3D object cluster

---

## 19. Do and Do Not

### Do

- Use deep black backgrounds.
- Use large white text.
- Use glass cards with subtle borders.
- Use lime green only for key highlights.
- Use purple as the main brand color.
- Use liquid gradients as background depth.
- Keep slides clean and spacious.
- Use one main idea per slide.

### Do Not

- Do not use neon colors for long paragraphs.
- Do not use all colors at equal strength.
- Do not place text on busy gradient areas.
- Do not overcrowd slides with many cards.
- Do not use low contrast gray for important text.
- Do not overuse glow effects.
- Do not make every card look active.

---

## 20. Final Theme Summary

The final theme should look like a premium dark glass product deck:

> **Black cinematic background, translucent glossy cards, liquid multi-color gradient waves, purple brand identity, lime green highlights, coral attention accents, cyan technical clarity, and readable white typography.**

This creates a strong balance between visual excitement and professional usability.

