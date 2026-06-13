---
name: indian-market-report
description: Use when creating Indian market intelligence reports, Telegram/Gmail finance digests, NSE/BSE market packs, HTML PPT decks, IPO/results/options calendars, or SEBI-safe stock watchlists that require source validation, freshness checks, sentiment, impact scoring, and evidence tracking.
---

# Indian Market Intelligence

## Core Rule

Generate research support, not personalized investment advice. Never claim to be a SEBI-registered adviser, never promise returns, and never present source-stated broker or Telegram trade calls as the skill's own advice.

For every report, keep an evidence layer with source, timestamp, freshness status, extraction method, confidence, and report section. Official exchange/regulatory sources override Telegram, email, news, and OCR-derived content.

## When To Load References

- `references/telegram-source-master.yaml`: when using Telegram channels or updating source coverage.
- `references/official-source-master.yaml`: when validating NSE/BSE/SEBI/RBI, brokers, filings, market data, or official calendars.
- `references/requirements-master.yaml`: before creating the final report or HTML presentation.
- `references/freshness-policy.yaml`: for today/latest/current reports, daily reports, holidays, stale data, conflicts, and action labels.
- `references/gmail-query-master.yaml`: when the user asks to search Gmail broker/research emails.
- `references/html-presentation-template.md`: before generating or modifying the HTML PPT structure.
- `references/indian-daily-market-analysis-html-slides.skill.md`: before generating or modifying the HTML PPT; this is the current controlling 18-slide deck contract.
- `references/screenshot-ui-requirements.json`: before modifying the HTML PPT UI; this is the visual contract derived from the user's screenshot references.

## Workflow

1. Resolve the report window and timezone. For daily reports, default to the previous Asia/Kolkata calendar day unless the user requests another date.
2. Collect source data:
   - Use `scripts/fetch_telegram_sources.py` for public Telegram previews.
   - Use Gmail tools with `references/gmail-query-master.yaml` when email search is requested or authorized.
   - Use official/public sites for market data, filings, calendars, holidays, VIX, options, and macro releases.
3. Extract artifacts with `scripts/extract_artifacts.py`. Treat image/OCR content as lower confidence until confirmed.
4. Build structured cells with `scripts/build_market_cells.py`.
5. Validate source freshness, authenticity, and required sections with `scripts/validate_market_report.py`.
6. Generate the HTML PPT with `scripts/build_html_presentation.mjs`.
7. Validate the HTML deck with `scripts/validate_html_presentation.mjs` and a browser visual check when available.

## Source Hierarchy

1. NSE, BSE, SEBI, RBI, company exchange filings, company investor relations.
2. Exchange/Kite/Zerodha or trusted broker market data.
3. SEBI-registered broker/research sources and official broker sites.
4. Reputable news: NDTV Profit, Moneycontrol, Mint, Business Standard, CNBC-TV18, Bloomberg, BusinessLine.
5. Telegram/social/email as discovery or supporting evidence unless the source is an official verified publisher or broker.

If sources conflict, use official filings/market data and record the conflict in the evidence notes.

## Required Report Sections

Include these sections unless the user narrows scope:

1. Executive summary.
2. Major news priority board.
3. Indian market snapshot.
4. VIX and volatility.
5. Weekly trend and close-line analysis.
6. Global markets.
7. Economic releases.
8. Event calendar.
9. Market holiday calendar.
10. FII/DII flows.
11. Sector heatmap.
12. Results tracker.
13. IPO/allotment/listing tracker.
14. Exchange listings/actions.
15. Exchange filings and corporate announcements.
16. Metals and commodities.
17. Currency/rates/macro.
18. Options data.
19. Broker/research views.
20. Source-stated trading calls.
21. What to consider.
22. What to avoid.
23. What to verify before entry.
24. Watchlist ranked by evidence strength.
25. Missing data, stale data, and extraction limitations.
26. Final SEBI-safe analyst view.

## Cell Contract

Every meaningful item should become a market cell:

- `section`
- `headline`
- `one_line_summary`
- `details`
- `sentiment`: `positive`, `negative`, `neutral`, or `mixed`
- `market_impact`: `high`, `medium`, or `low`
- `action_label`: `consider`, `watch`, `avoid`, `verify`, or `wait`
- `freshness`: `current`, `requested-window`, `historical-context`, `stale`, or `unknown`
- `confidence`: `high`, `medium`, or `low`
- `source_quality`
- `source_links`
- `tickers`
- `sector`
- `evidence_notes`

## Action Labels

- `consider`: strong evidence, current data, confirmed source quality, and manageable risk.
- `watch`: relevant signal but needs price/action confirmation.
- `avoid`: weak setup, stale data, high uncertainty, or negative risk skew.
- `verify`: important claim lacks official confirmation.
- `wait`: event risk or missing fresh data.

Use these labels as a decision-support framework, not as personalized instructions.

## Output Rules

HTML PPT is the preferred output. It must follow `references/indian-daily-market-analysis-html-slides.skill.md`: a fixed 18-slide Indian Daily Market Analysis deck, implemented as one self-contained `.html` file with inline CSS, inline JavaScript, and inline SVG. It must be shareable like a PPT-style artifact without localhost, a dev server, external scripts, external stylesheets, npm, React, or runtime module imports. It must be full-screen, readable, navigable, themeable, voice-readable, date-correct, and chart-first. Split dense slides instead of shrinking text until unreadable.

Use the fixed 18-slide slide plan before rendering. Do not generate repeated empty section slides; use `Data unavailable` inside required visual slots when structured data is missing and consolidate missing/stale/unavailable coverage on slide 18. Move source-heavy content, source coverage, data-quality notes, and the full disclaimer to slide 18.

Use icon-only circular navigation and voice controls with accessible labels and keyboard support. Avoid visible text navigation buttons and visible dropdown navigation in the final deck.

Use Lucide-style SVG icons for UI and financial semantics. In React implementations, `lucide-react` is acceptable. In the required single-file HTML PPT output, embed the SVG icon markup inline so the file works without external assets or runtime imports. Do not extract icons from generated images, do not use PNG/JPG icons unless explicitly provided, and do not invent official logos; use text badges for source names when official logo files are not available.

Use clean financial UI, source links, numeric values, charts, and compact sentiment/impact badges. Prefer candlesticks, close-line trend, VIX, FII/DII bars, option strike/OI bars, sector heatmaps, timelines, and sentiment/impact matrices over text-heavy slides. 3D-style icons may be used only when they improve comprehension. Avoid decorative clutter.

The final report must include a disclaimer: research support only; no guaranteed returns; consult a SEBI-registered adviser for personalized investment decisions.
