# Claude-Inspired Extended Color System Theme

A warm, minimal, premium color system inspired by the provided Claude-style palette. This theme uses a soft neutral base, a warm coral brand color, readable charcoal foregrounds, and semantic colors for product UI, dashboards, presentations, reports, and learning slides.

---

## 1. Theme Personality

**Design direction:** warm, calm, minimal, readable, premium, and friendly.

Use this theme when you want:

- A soft off-white interface instead of a harsh white UI.
- A warm brand feel using coral/orange accents.
- Clean educational slides, dashboards, cards, forms, and reports.
- Professional but approachable UI/UX.
- Subtle glossy or liquid-glass effects without reducing readability.

Avoid using this theme for:

- Neon cyberpunk designs.
- Very dark enterprise dashboards unless you create a separate dark-mode variant.
- Interfaces that need a cold blue-only technical look.

---

## 2. Core Palette

These are the foundation colors. Use them consistently across the product, presentation, or design system.

| Token | Color Name | Hex | RGB | Primary Use |
|---|---:|---:|---:|---|
| `--color-brand` | Crail / Coral | `#C15F3C` | `193, 95, 60` | Primary brand color, CTA buttons, active states, highlights |
| `--color-white` | White | `#FFFFFF` | `255, 255, 255` | Clean cards, elevated panels, input backgrounds, inverse text |
| `--color-bg` | Pampas | `#F4F3EE` | `244, 243, 238` | Main page background, slide background, app shell background |
| `--color-muted-surface` | Cloudy | `#B1ADA1` | `177, 173, 161` | Muted surfaces, disabled states, subtle secondary blocks |

### Recommended Background Hierarchy

| Layer | Recommended Color | When to Use |
|---|---|---|
| Page / Canvas background | `#F4F3EE` Pampas | Main default background for websites, dashboards, slides, and documents |
| Primary card background | `#FFFFFF` White | Cards, panels, modals, data blocks, readable content areas |
| Secondary card background | `#F8F7F2` soft Pampas tint | Nested cards, quiet sections, grouped areas |
| Muted block background | `#B1ADA1` Cloudy | Disabled cards, muted tags, neutral visual blocks, secondary UI elements |
| Brand surface | `#C15F3C` Crail | CTA sections, active navigation, hero badges, brand highlights |

---

## 3. Foreground and Text Colors

Text should be highly readable. Do not use decorative gradients for body text.

| Token | Color Name | Hex | RGB | Usage |
|---|---:|---:|---:|---|
| `--text-primary` | Primary Charcoal | `#2B2926` | `43, 41, 38` | Main body text, titles on light backgrounds |
| `--text-brand` | Crail | `#C15F3C` | `193, 95, 60` | Brand headings, emphasis, links, active labels |
| `--text-secondary` | Muted Brown Gray | `#6F6A61` | `111, 106, 97` | Subheadings, labels, descriptions, helper text |
| `--text-muted` | Cloudy | `#B1ADA1` | `177, 173, 161` | Captions, disabled text, low-priority labels |
| `--text-inverse` | White | `#FFFFFF` | `255, 255, 255` | Text on brand, dark, or colored backgrounds |

### Text Usage Rules

- Use `#2B2926` for most text on `#F4F3EE` and `#FFFFFF`.
- Use `#C15F3C` only for emphasis, not for long paragraphs.
- Use `#6F6A61` for secondary explanations, metadata, helper text, and card descriptions.
- Use `#B1ADA1` only for muted or disabled text. Do not use it for important content.
- Use `#FFFFFF` for text on `#C15F3C`, `#5F7F95`, `#6F8F72`, or other dark colored surfaces.

---

## 4. Semantic Colors

Use semantic colors to communicate meaning. Keep them consistent across the entire UI.

| Token | Name | Hex | RGB | Meaning | Usage |
|---|---:|---:|---:|---|---|
| `--success` | Sage Green | `#6F8F72` | `111, 143, 114` | Success, completed, growth | Success messages, completed badges, positive states |
| `--error` | Clay Red | `#B84A3A` | `184, 74, 58` | Error, danger, critical action | Error alerts, destructive actions, validation failures |
| `--warning` | Ochre Yellow | `#D8A23A` | `216, 162, 58` | Warning, attention needed | Warnings, pending review, caution notes |
| `--info` | Steel Blue | `#5F7F95` | `95, 127, 149` | Information, help, links, updates | Info alerts, neutral status, documentation links |
| `--creative` | Lavender | `#9B86A8` | `155, 134, 168` | Creative, premium, ideas | Creative badges, design notes, premium accents |
| `--positive` | Olive Green | `#8A9455` | `138, 148, 85` | Positive trend, improvement | Improving metrics, growth indicators, positive movement |

### Semantic Background Tints

Use soft tinted backgrounds for alerts and badges. These improve readability and reduce visual aggression.

| Semantic Role | Strong Color | Soft Background | Recommended Text/Icon |
|---|---:|---:|---:|
| Success | `#6F8F72` | `#EEF6EA` | `#3F613F` |
| Error | `#B84A3A` | `#FBE7E3` | `#8C3328` |
| Warning | `#D8A23A` | `#FFF1D6` | `#9A640E` |
| Info | `#5F7F95` | `#E9F2F8` | `#31566F` |
| Creative | `#9B86A8` | `#F3ECF7` | `#6F4B7B` |
| Positive | `#8A9455` | `#F3F3DC` | `#626B2F` |

---

## 5. Color Combinations

Use these combinations for safe readability and visual consistency.

| Foreground | Background | Use Case |
|---|---|---|
| `#C15F3C` | `#FFFFFF` | Brand headings, links, icons, highlights on cards |
| `#C15F3C` | `#F4F3EE` | Brand labels, section titles, active navigation |
| `#FFFFFF` | `#C15F3C` | Primary buttons, CTA banners, selected chips |
| `#2B2926` | `#F4F3EE` | Main text on page background |
| `#2B2926` | `#FFFFFF` | Main text inside cards and panels |
| `#FFFFFF` | `#B1ADA1` | Muted button labels or neutral badges only |
| `#FFFFFF` | `#5F7F95` | Info button or info card header |
| `#FFFFFF` | `#6F8F72` | Success button or completed status badge |
| `#FFFFFF` | `#B84A3A` | Error button or destructive action |
| `#2B2926` | `#FFF1D6` | Warning alert body text |

### Avoid These Combinations

- Do not use `#B1ADA1` text on `#F4F3EE`; contrast is too low.
- Do not use long `#C15F3C` paragraphs on `#F4F3EE`; use it only for emphasis.
- Do not place `#D8A23A` text directly on white for small text; use a darker warning text such as `#9A640E`.
- Do not use multicolor gradients behind body text unless a translucent readability layer is added.

---

## 6. UI Component Guidelines

### Buttons

#### Primary Button

Use for the most important action on a screen.

- Background: `#C15F3C`
- Text: `#FFFFFF`
- Border: `#C15F3C`
- Hover: slightly darker coral, such as `#A94D2E`
- Shadow: soft warm shadow using `rgba(193, 95, 60, 0.22)`

#### Secondary Button

Use for supporting actions.

- Background: `#FFFFFF` or transparent
- Text: `#C15F3C`
- Border: `#C15F3C`
- Hover background: `#F4F3EE`

#### Success Button

- Background: `#6F8F72`
- Text: `#FFFFFF`
- Use for confirmed, completed, or positive actions.

#### Info Button

- Background: `#5F7F95`
- Text: `#FFFFFF`
- Use for learn more, details, help, or documentation actions.

#### Disabled Button

- Background: `#B1ADA1`
- Text: `#FFFFFF`
- Opacity: 70% to 80%
- Cursor: not allowed

---

### Cards

Use cards to group information clearly.

- Card background: `#FFFFFF`
- Page background: `#F4F3EE`
- Heading: `#2B2926` or `#C15F3C`
- Body text: `#2B2926`
- Secondary text: `#6F6A61`
- Border: `rgba(177, 173, 161, 0.35)`
- Border radius: `16px` to `24px`
- Shadow: soft, low-contrast shadow

Recommended card styling:

```css
.card {
  background: #FFFFFF;
  color: #2B2926;
  border: 1px solid rgba(177, 173, 161, 0.35);
  border-radius: 20px;
  box-shadow: 0 12px 30px rgba(43, 41, 38, 0.08);
}
```

---

### Alerts and Notifications

| Alert Type | Background | Border | Icon/Text Accent | Body Text |
|---|---:|---:|---:|---:|
| Success | `#EEF6EA` | `#6F8F72` | `#6F8F72` | `#2B2926` |
| Error | `#FBE7E3` | `#B84A3A` | `#B84A3A` | `#2B2926` |
| Warning | `#FFF1D6` | `#D8A23A` | `#D8A23A` | `#2B2926` |
| Info | `#E9F2F8` | `#5F7F95` | `#5F7F95` | `#2B2926` |
| Creative | `#F3ECF7` | `#9B86A8` | `#9B86A8` | `#2B2926` |
| Positive | `#F3F3DC` | `#8A9455` | `#8A9455` | `#2B2926` |

Alert rules:

- Keep alert text short and action-oriented.
- Use colored icons for quick recognition.
- Use soft-tinted backgrounds instead of fully saturated backgrounds for large alerts.
- Use fully saturated semantic colors only for badges, icons, left borders, or small headers.

---

### Badges and Chips

| Badge | Background | Text | Border |
|---|---:|---:|---:|
| Brand | `#F7E5DC` | `#C15F3C` | `rgba(193, 95, 60, 0.35)` |
| Success | `#EEF6EA` | `#3F613F` | `rgba(111, 143, 114, 0.35)` |
| Error | `#FBE7E3` | `#8C3328` | `rgba(184, 74, 58, 0.35)` |
| Warning | `#FFF1D6` | `#9A640E` | `rgba(216, 162, 58, 0.35)` |
| Info | `#E9F2F8` | `#31566F` | `rgba(95, 127, 149, 0.35)` |
| Creative | `#F3ECF7` | `#6F4B7B` | `rgba(155, 134, 168, 0.35)` |
| Positive | `#F3F3DC` | `#626B2F` | `rgba(138, 148, 85, 0.35)` |

---

## 7. Liquid Glossy / Premium Visual Effects

The image uses glossy highlights and soft dimensional effects. Use them as accents, not everywhere.

### Glossy Surface Formula

Use this for hero buttons, color swatches, premium cards, and key visual elements.

```css
.glossy-surface {
  position: relative;
  border-radius: 22px;
  background:
    radial-gradient(circle at 18% 12%, rgba(255,255,255,0.75), transparent 28%),
    linear-gradient(145deg, rgba(255,255,255,0.22), rgba(255,255,255,0.04)),
    #C15F3C;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.45),
    inset 0 -10px 18px rgba(43,41,38,0.16),
    0 16px 30px rgba(43,41,38,0.16);
}
```

### Liquid Multicolor Accent Gradient

Use only for decorative accents, hero visuals, and section dividers. Do not use behind long text.

```css
.liquid-gradient-accent {
  background:
    radial-gradient(circle at 20% 20%, rgba(255,255,255,0.65), transparent 24%),
    linear-gradient(135deg,
      #C15F3C 0%,
      #E08A6A 18%,
      #6F8F72 36%,
      #5F7F95 54%,
      #9B86A8 72%,
      #D8A23A 100%
    );
  border-radius: 28px;
  box-shadow: 0 18px 45px rgba(43,41,38,0.18);
}
```

### Glossy Effect Rules

- Use glossy effects for 10% to 20% of the design, not every component.
- Keep main content cards mostly clean and readable.
- Add shine to buttons, hero badges, decorative blobs, and color chips.
- Avoid strong glossy effects behind paragraphs, tables, code, or charts.
- Use neutral `#F4F3EE` and `#FFFFFF` as the readability base.

---

## 8. Layout and Spacing Guidelines

### General UI Layout

- Use `#F4F3EE` as the main background.
- Use white cards to separate content from the background.
- Use generous spacing between sections.
- Use rounded corners for a soft premium feel.
- Keep text blocks short and scannable.
- Use the brand color only to guide attention.

### Recommended Spacing

| Element | Spacing |
|---|---:|
| Page padding | `24px` to `48px` |
| Card padding | `20px` to `32px` |
| Card gap | `16px` to `24px` |
| Section gap | `40px` to `64px` |
| Button padding | `12px 18px` or `14px 22px` |
| Border radius | `16px` to `28px` |

---

## 9. Typography Guidelines

Recommended font direction:

- Use modern, readable sans-serif fonts.
- Good choices: Inter, Manrope, SF Pro, Segoe UI, Aptos, or Helvetica Neue.
- Use large headings and comfortable line height.

| Text Role | Weight | Size Guidance | Color |
|---|---:|---:|---:|
| Hero title | 700 to 800 | 40px to 64px | `#2B2926` |
| Section title | 650 to 750 | 24px to 36px | `#2B2926` or `#C15F3C` |
| Card title | 600 to 700 | 18px to 24px | `#2B2926` |
| Body text | 400 to 500 | 15px to 18px | `#2B2926` |
| Helper text | 400 to 500 | 13px to 15px | `#6F6A61` |
| Caption | 400 | 12px to 13px | `#6F6A61` |

---

## 10. Presentation / Slide Guidelines

For slide decks, use this theme as follows:

### Slide Background

- Default: `#F4F3EE`
- Content cards: `#FFFFFF`
- Section dividers: `#C15F3C` with white text, or Pampas background with Crail accents.

### Slide Text

- Main title: `#2B2926`
- Highlight words: `#C15F3C`
- Body text: `#2B2926`
- Small text: `#6F6A61`
- Text on dark/brand panels: `#FFFFFF`

### Slide Design Rules

- Keep safe margins on all sides.
- Avoid placing text too close to edges.
- Use large readable text.
- Prefer 3 to 5 major points per slide.
- Use semantic colors for meaning, not decoration.
- Use glossy gradients only for accents, not for heavy backgrounds.
- Use rounded white cards over Pampas background for clean structure.

---

## 11. Data Visualization Guidelines

Use color intentionally in charts.

| Chart Need | Recommended Color |
|---|---:|
| Primary series | `#C15F3C` |
| Secondary series | `#5F7F95` |
| Success / growth | `#6F8F72` |
| Warning / risk | `#D8A23A` |
| Error / loss | `#B84A3A` |
| Creative / experimental | `#9B86A8` |
| Positive trend | `#8A9455` |
| Grid lines | `rgba(177, 173, 161, 0.30)` |
| Axis text | `#6F6A61` |

Chart rules:

- Use no more than 5 to 6 colors in one chart.
- Do not use semantic colors randomly; red should mean error, loss, or danger.
- Use muted grid lines.
- Keep chart backgrounds white or Pampas.
- Use dark charcoal for labels.

---

## 12. Accessibility Guidelines

- Primary readable text should be `#2B2926` on `#F4F3EE` or `#FFFFFF`.
- Use `#FFFFFF` text on saturated colors such as `#C15F3C`, `#5F7F95`, `#6F8F72`, and `#B84A3A`.
- Do not rely on color alone. Pair color with icons, labels, or text.
- Avoid small text on colored backgrounds.
- Keep button labels bold enough to read quickly.
- Use semantic backgrounds as soft tints for larger alert cards.

---

## 13. CSS Design Tokens

```css
:root {
  /* Core Palette */
  --color-brand: #C15F3C;
  --color-white: #FFFFFF;
  --color-bg: #F4F3EE;
  --color-muted-surface: #B1ADA1;

  /* Text / Foreground */
  --text-primary: #2B2926;
  --text-brand: #C15F3C;
  --text-secondary: #6F6A61;
  --text-muted: #B1ADA1;
  --text-inverse: #FFFFFF;

  /* Semantic Colors */
  --success: #6F8F72;
  --error: #B84A3A;
  --warning: #D8A23A;
  --info: #5F7F95;
  --creative: #9B86A8;
  --positive: #8A9455;

  /* Semantic Soft Backgrounds */
  --success-bg: #EEF6EA;
  --error-bg: #FBE7E3;
  --warning-bg: #FFF1D6;
  --info-bg: #E9F2F8;
  --creative-bg: #F3ECF7;
  --positive-bg: #F3F3DC;

  /* Borders and Shadows */
  --border-soft: rgba(177, 173, 161, 0.35);
  --shadow-soft: 0 12px 30px rgba(43, 41, 38, 0.08);
  --shadow-glossy: 0 18px 45px rgba(43, 41, 38, 0.18);

  /* Radius */
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 22px;
  --radius-xl: 28px;
}
```

---

## 14. Sample Theme CSS

```css
body {
  margin: 0;
  background: var(--color-bg);
  color: var(--text-primary);
  font-family: Inter, Manrope, "Segoe UI", Arial, sans-serif;
}

.page-shell {
  background: var(--color-bg);
  padding: 40px;
}

.card {
  background: var(--color-white);
  color: var(--text-primary);
  border: 1px solid var(--border-soft);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-soft);
  padding: 28px;
}

.heading {
  color: var(--text-primary);
  font-weight: 750;
  letter-spacing: -0.03em;
}

.heading .highlight {
  color: var(--color-brand);
}

.text-secondary {
  color: var(--text-secondary);
}

.button-primary {
  background:
    radial-gradient(circle at 20% 10%, rgba(255,255,255,0.55), transparent 28%),
    linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0)),
    var(--color-brand);
  color: var(--text-inverse);
  border: 1px solid var(--color-brand);
  border-radius: 14px;
  padding: 12px 20px;
  font-weight: 700;
  box-shadow: 0 12px 24px rgba(193, 95, 60, 0.22);
}

.button-secondary {
  background: var(--color-white);
  color: var(--color-brand);
  border: 1px solid var(--color-brand);
  border-radius: 14px;
  padding: 12px 20px;
  font-weight: 700;
}

.alert-success {
  background: var(--success-bg);
  border: 1px solid rgba(111, 143, 114, 0.35);
  color: var(--text-primary);
}

.alert-error {
  background: var(--error-bg);
  border: 1px solid rgba(184, 74, 58, 0.35);
  color: var(--text-primary);
}

.alert-warning {
  background: var(--warning-bg);
  border: 1px solid rgba(216, 162, 58, 0.35);
  color: var(--text-primary);
}

.alert-info {
  background: var(--info-bg);
  border: 1px solid rgba(95, 127, 149, 0.35);
  color: var(--text-primary);
}
```

---

## 15. Implementation Checklist

Before finalizing any UI or slide using this theme, check the following:

- The main background uses `#F4F3EE`.
- Cards and content panels use `#FFFFFF`.
- Main text uses `#2B2926`.
- Secondary text uses `#6F6A61`.
- Brand emphasis uses `#C15F3C`.
- Semantic colors are used only for their intended meanings.
- Body text is not placed on busy gradients.
- Glossy effects are used selectively.
- Buttons have clear contrast.
- Alerts include icons or labels, not only color.
- Layout has enough spacing and safe margins.
- Text remains readable at presentation size.

---

## 16. Quick Usage Recommendation

For most designs, use this simple structure:

- **Background:** `#F4F3EE`
- **Cards:** `#FFFFFF`
- **Primary text:** `#2B2926`
- **Secondary text:** `#6F6A61`
- **Brand / CTA:** `#C15F3C`
- **Success:** `#6F8F72`
- **Error:** `#B84A3A`
- **Warning:** `#D8A23A`
- **Info:** `#5F7F95`
- **Creative accent:** `#9B86A8`
- **Positive trend:** `#8A9455`

This keeps the system clean, readable, premium, and consistent.
