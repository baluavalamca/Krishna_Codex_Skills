# HTML Presentation Template

Use a visual-first, full-screen market deck. Each slide must fit one viewport, avoid scrolling, and explain market status through charts before dense text. The output must be one self-contained `.html` file with inline CSS and JS so it can be shared like a PPT-style artifact.

Before modifying the deck UI, load `screenshot-ui-requirements.json` and treat it as the current visual contract. The required look is a screenshot-style Indian Daily Market Analysis dashboard: glossy light/dark financial cards, dense but readable grid layouts, semantic multicolor icons, a fixed right control rail, visible date/status in the header, and no empty placeholder sections.

## Required Controls

- Icon-only circular previous/next navigation.
- Icon-only slide index control; no visible dropdown or text navigation.
- Icon-only theme switcher with market themes: Terminal Dark, Exchange Light, Volatility High Contrast, Closing Bell.
- Icon-only fullscreen button.
- Icon-only voice readout controls: read current slide, pause/resume, stop.
- Progress indicator may show compact numbers such as `3/12`.
- Every icon control must include `aria-label`, `title`, visible focus state, hover/pressed state, and a 44-48px hit target.
- Use Lucide-style SVG icons for interface and semantic content icons. For single-file HTML output, embed icons as inline SVG code. Do not depend on generated PNG icon pixels, external icon files, external JavaScript, or `lucide-react` at runtime.
- Use text badges rather than invented logos for NSE, BSE, SEBI, RBI, Moneycontrol, TradingView, and broker/source names unless official logo assets are provided.
- Keyboard controls: ArrowLeft, ArrowRight, Home, End, Space, R, P, S, F, T.
- Do not require localhost, a dev server, external scripts, external stylesheets, npm, or runtime module imports.

## Slide Layout Rules

- Build a slide plan before rendering HTML.
- Create slides only when the section has validated cells, chart data, or a required summary value.
- Do not render repeated empty slides. Consolidate missing, stale, unread, and unavailable data into one Data Quality & Coverage slide.
- Keep slide titles short and dates visible on cover, section header, and footer.
- Use a fixed full-viewport stage with `100dvh`, `clamp()` typography, constrained grids, and no scrolling.
- Limit cards to four per slide. Split dense content into additional slides.
- Prefer charts, timelines, heatmaps, candlesticks, bars, and matrices over text cards.
- Use tables only for source coverage or dense official facts.
- Use cards only for repeated news/research cells; do not nest cards inside cards.

## Visual Semantics

- Green: positive or risk-on.
- Red: negative or risk-off.
- Amber: mixed, verify, wait, or event risk.
- Blue/gray: neutral, context, or data note.
- Sentiment should be a compact badge or chart color, not an extra control panel.
- Candlestick, close-line, VIX, FII/DII, option OI, sector heatmap, global market, event calendar, and source coverage visuals should be used whenever matching data exists.
- Do not show IPO, metals, or currency slides unless the user explicitly enables them or the current report includes validated market-critical context for those sections.

## Date And Freshness

- Never show `Date: n/a`.
- Every deck must show report window, report date, generation timestamp, and timezone.
- If `report_date` is missing, derive it from `report_window`, source timestamps, or generation timestamp, in that order.
- Mark stale or unavailable data in the Data Quality & Coverage slide rather than using it as an action cue.

## Disclaimer

Every deck must include: This is research support, not personalized investment advice. It does not guarantee returns. Verify with official sources and consult a SEBI-registered adviser for personal decisions.
