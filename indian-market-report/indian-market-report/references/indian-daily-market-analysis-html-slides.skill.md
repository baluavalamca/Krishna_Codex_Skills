# Indian Daily Market Analysis HTML Slide Generator

## Purpose

Generate a clean, professional, full-screen HTML presentation for Indian Daily Market Analysis. The output must be a single shareable `.html` file with inline CSS, inline JavaScript, and inline SVG only. It must not require localhost, a dev server, external scripts, external stylesheets, external images, npm, React, or runtime imports.

## Design Contract

- Use the fixed deck title: `Indian Daily Market Analysis`.
- Use an 18-slide 16:9 dashboard-style deck.
- Use light and dark themes with system theme detection and manual toggle.
- Use a right-side vertical rounded control rail on every slide.
- Use icon-only controls with accessible labels and tooltips.
- Use browser SpeechSynthesis for slide readout.
- Use the Fullscreen API.
- Use keyboard navigation: Right/Left, Space, Home, End, `F`, `R`, `T`, and Escape.
- Keep source-heavy content only on the final source/disclaimer slide.
- Keep early slides chart-first and concise.
- Use `Data unavailable` for missing structured values. Do not fabricate market prices, VIX, flows, options, sector returns, or stock values.
- Use inline SVG icons and CSS/SVG chart primitives. Do not extract icons from screenshots. Do not use PNG/JPG icons unless explicitly provided. Use text badges instead of invented official logos.

## Fixed Slide Plan

1. Market Overview
2. Sector Performance Overview
3. IPO, Corporate News & Economic Events
4. Market Trend & Technical Overview
5. FII / DII Activity & Market Breadth
6. Global Markets, Currency, Commodities & Bonds
7. Top Gainers, Losers, Active Stocks & Breakout Scans
8. Bank Nifty & Financial Sector Deep Dive
9. Nifty 500 / Broader Market View
10. Options Data: Nifty & Bank Nifty
11. Major News Priority Board
12. Evidence-Ranked Watchlist
13. Analyst View: Consider / Avoid / Verify
14. Weekly Market Summary
15. Learn One Market Concept
16. Market Glossary: Learn New Words
17. Fun Facts About the Market
18. Source Information, Data Quality & Disclaimer

## Data Mapping

Map the existing `market_cells.json` into slides by `section`, headline keywords, sentiment, market impact, confidence, freshness, tickers, sector, source quality, and evidence notes.

When numeric structured data exists, use it for KPI cards, gauges, bars, donuts, sparklines, candlesticks, and option charts. When numeric structured data is missing, show `Data unavailable` in that visual slot and list the gap on slide 18.

Use safe action labels only:

- Watch
- Consider
- Verify
- Wait
- Avoid
- Monitor

## Content Safety

The deck is research support only. Never use direct personalized investment commands or guarantee outcomes.

Do not use:

- Buy now
- Sell now
- Guaranteed profit
- Sure shot
- Jackpot
- Risk-free
- Must buy
- Target guaranteed
- Insider tip

Use source-stated language for broker or Telegram claims. Use official exchange, regulatory, company filing, and company investor-relations sources as the highest-confidence layer.

## Required Final Disclaimer

The final slide must include:

`This report is for educational and research purposes only. It is not personalized investment advice. Market data may be delayed or incomplete. Verify important information with official sources before making financial decisions. Consult a SEBI-registered investment advisor for personal investment advice.`

## Validation Requirements

Generated decks must pass these checks:

- Exactly 18 slides.
- Inline CSS and inline JavaScript only.
- No `<img>` tags.
- No external scripts or stylesheets.
- No runtime module imports.
- No localhost/dev-server dependency.
- No `Date: n/a`.
- Right control rail exists.
- Theme, voice, fullscreen, and keyboard code exists.
- Controls have accessible labels.
- Final slide includes source information, data quality, and disclaimer.
- No banned direct trading phrases.
