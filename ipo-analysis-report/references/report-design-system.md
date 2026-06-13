# IPO Report Design System

Use this file before generating PDF, HTML, PPT, or visual IPO reports.

## Design Direction

Use an institutional finance research style:

- Trustworthy, premium, restrained, and evidence-heavy.
- High contrast with readable typography.
- Dense but scannable, using KPI cards, section bands, charts, and compact tables.
- Avoid decorative clutter, low-contrast text, tiny source notes, and repeated text-only pages.
- Use visual sentiment badges and simple vector icons for positive, warning, risk, calendar, product, location, global, and governance signals when useful.
- When refining an existing visual report, preserve the established structure, theme, charts, cards, and section order unless the user explicitly asks for a redesign. Prefer spacing, pagination, padding, and copy refinements over replacing the report with a plain text/table-only version.
- If the user asks for a modern/glossy UI, use restrained glassmorphism-style cards: rounded corners, subtle multi-color gradients, light borders, soft depth, and neutral readable backgrounds. Keep tables only for evidence precision; use KPI cards, bar panels, charts, and bento-like summary blocks for executive/dashboard pages.
- If the user asks for a full UI revamp/redesign, do not mix old and new visual systems. Create a clean redesign with one consistent layout language across cover, headers, cards, charts, risk blocks, evidence pages, and verdict pages. Remove legacy table-first chrome, old cover treatments, and mismatched section styles from the new output.
- For liquid/glossy PDF reports, keep cover text inside a dedicated high-contrast panel. Do not place primary title text directly over busy gradients.
- Use readable PDF typography: page titles at least 20 pt, card values 15-22 pt, card labels at least 8 pt, body text at least 10 pt, and footers at least 8 pt.
- Card text must wrap or truncate safely inside the card. Long values such as valuation ranges, research labels, or issue notes must never spill into neighboring cards.
- When visual QA rendering is unavailable, make the layout conservative by construction: fewer cards per row, larger gutters, larger card heights, and bounded text lines.

## Theme

Default palette:

| Role | Color |
|---|---|
| Primary navy | `#0F172A` |
| Ink | `#14213D` |
| Teal signal | `#0F766E` |
| Premium gold | `#A16207` |
| Positive | `#15803D` |
| Warning | `#B45309` |
| Risk | `#B91C1C` |
| Background | `#F8FAFC` |
| Soft panel | `#FFFFFF` |
| Border | `#CBD5E1` |

Typography guidance:

- PDF fallback fonts: Helvetica / Helvetica-Bold.
- Web/HTML preferred fonts: Lexend for headings and Source Sans 3 for body.
- Minimum PDF body size: 8.5 pt for compact tables, 9.5 pt for paragraphs.
- Source text may be 7 pt only when secondary and still readable.

## Required Visual Blocks

For every full IPO PDF/HTML/PPT report, include:

- Executive KPI strip: score, label, IPO size, price band, OFS/fresh split, listing date.
- Segment revenue mix chart.
- Margin trend chart.
- Capacity utilization chart when disclosed.
- Customer concentration chart: top-customer revenue, customer count, repeat-customer count, and repeat-customer ratio where disclosed.
- Operating KPI dashboard: order book or order-book disclosure status, capacity utilization, revenue, EBITDA, PAT, and demand proxy metrics.
- Competitor / peer valuation table or chart.
- Risk heatmap or risk register.
- Sentiment analysis matrix with color-coded positive / watch / risk signals.
- Timeline strip for IPO dates and lock-in.
- Company profile card with key people, locations, and global presence.
- Pre-apply checklist.
- Data acquisition log.

## Chart Rules

- Every chart must have a short insight title.
- Label the values directly where possible.
- Use consistent colors for the same segment across the report.
- Do not rely on color alone; include legends and labels.
- Avoid more than 5 colors in one chart.
- If a chart would become unreadable, use a table plus bar indicators.
- Replace long explanatory paragraphs with bar charts, KPI cards, heatmaps, or compact tables whenever the data can be expressed visually without losing precision.
- If order-book data is not disclosed, show a visual disclosure-status card instead of burying the limitation in paragraph text.
- For glossy PDFs, avoid over-saturated full-page gradients behind body text. Use gradients in headers, cards, badges, bars, and section accents while preserving high contrast and readable table rows.

## Layout Rules

- Use safe margins and predictable section rhythm.
- Prefer 2-column pages only when both columns have enough width for readable text.
- Do not pack more than two dense tables on one page.
- Text must not overlap other text, chart labels, borders, footer, or container edges.
- Text must fit inside tables/cards; if a table is dense, split it across pages or shorten labels.
- Use generous cell padding for dense tables and avoid long unbroken strings.
- Keep fixed-size drawings limited to short labels; put detailed text in Platypus tables/paragraphs so it can wrap safely.
- For PDF reports with many tables, prefer landscape pages or additional pages over shrinking text.
- Do not place fixed-position chart drawings immediately before dense tables unless there is a spacer and enough page height.
- Prefer table-based bar charts for PDF when visual rendering cannot be checked.
- Use at least 6 pt table padding and keep dense table body text at 8 pt or larger.
- Keep chart labels horizontal where possible.
- Prefer summary insight cards before detailed tables.
- Keep source notes near the section they support.

## Validation

Before final delivery:

- Confirm required sections exist in extracted text.
- Confirm charts have labels and legends.
- Confirm no table text is known to overflow.
- Confirm no fixed chart label is likely to collide with neighbouring labels or container borders.
- If rendered visual QA is unavailable, generate a spacious fallback version that avoids fixed overlapping chart labels.
- Render pages to images when tools are available; otherwise state that only structural/text validation was performed.
