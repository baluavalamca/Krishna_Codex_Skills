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
- `references/eod_market_report_template.html`: before generating any EOD HTML PPT report. This is the user's canonical latest template and the default future-report template.
- `references/market-data-fill-policy.yaml`: before filling stock, sector, one-day, one-week, Bank Nifty component, or yfinance/Kite-backed template fields.
- `references/ipo-source-hierarchy.yaml`: before filling IPO/open/upcoming/allotment/listing/GMP rows or deciding IPO data is unavailable.
- `references/html-presentation-template.md`: only when creating a new presentation structure or when the canonical EOD template is not applicable.
- `references/indian-daily-market-analysis-html-slides.skill.md`: legacy/fallback 18-slide contract. Use only when the user explicitly asks for the older self-contained 18-slide deck or when no template-based output is requested.
- `references/screenshot-ui-requirements.json`: before modifying the HTML PPT UI; this is the visual contract derived from the user's screenshot references.

## Workflow

1. Resolve the report window and timezone. For daily reports, default to the previous Asia/Kolkata calendar day unless the user requests another date.
2. Collect source data:
   - Use `scripts/fetch_telegram_sources.py` for public Telegram previews.
   - Use Gmail tools with `references/gmail-query-master.yaml` when email search is requested or authorized.
   - Use official/public sites for market data, filings, calendars, holidays, VIX, options, and macro releases.
   - Use `references/market-data-fill-policy.yaml` to map Indian stock/sector names to yfinance/Kite symbols and fill one-day/one-week price fields before rendering.
   - Treat a failed Kite MCP quote call as a session/source-state failure, not as market-data absence; immediately continue with yfinance/public data and record the Kite failure in `DATA.dq`.
   - Use `references/ipo-source-hierarchy.yaml` for IPO source order, confidence labels, GMP handling, registrar caveats, and required IPO fields.
3. Extract artifacts with `scripts/extract_artifacts.py`. Treat image/OCR content as lower confidence until confirmed.
4. Build structured cells with `scripts/build_market_cells.py`.
5. Validate source freshness, authenticity, and required sections with `scripts/validate_market_report.py`.
6. Generate the HTML PPT from `references/eod_market_report_template.html` by copying the template and updating only the embedded `const DATA = { ... }` payload for the report date. Preserve the template shell, sections, CSS, controls, external references, and rendering JavaScript exactly unless the user explicitly asks for design/template changes.
   - Fill `DATA.corpNews` with actual report-window company/filing/earnings items from NSE/BSE/company filings where possible; if official exchange endpoints are blocked, use source-labeled public earnings/calendar sources and move fetch limitations to `DATA.dq`.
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

HTML PPT is the preferred output. For EOD/daily Indian market reports, use `references/eod_market_report_template.html` as the canonical template. Copy the template to the requested/generated output path and update only the embedded `DATA` object values for the target report window. Do not remove or rewrite existing template references, section structure, CSS, controls, Chart.js/Google Font links, rendering JavaScript, accessibility labels, or voice/fullscreen/navigation behavior unless the user explicitly requests a template redesign.

Treat `references/indian-daily-market-analysis-html-slides.skill.md` as legacy fallback guidance, not the default. Do not force the fixed 18-slide plan when the canonical template is being used. Preserve the canonical template's existing slide count and sections; populate unavailable items with clear `Verify`, `Wait`, `Data unavailable`, `Login required`, `Not extracted`, or `Public preview only` labels inside the data payload instead of deleting sections.

When updating the canonical template:

- Find `const DATA = { ... }` and the rendering boundary comment that starts `RENDERING — leave this section alone`.
- Replace only values inside `DATA`; do not edit content before `const DATA =` or after the rendering boundary.
- Preserve all existing source/reference links in the template. Add new source links only inside `DATA.sources` when useful.
- Fill available one-day and one-week stock/sector fields before using placeholders. For every mapped stock in `DATA.gainers`, `DATA.losers`, `DATA.active`, or `DATA.bankNiftyComp`, try yfinance with the mapped symbol from `references/market-data-fill-policy.yaml`; try Kite only after a successful login/session. Do not leave `ltp:"Verify"` for a mapped symbol when yfinance returned report-date close data.
- Keep text placeholders out of numeric fields rendered by `pctFmt()`. For unavailable percentages, use numeric `0.00` and explain the missing source in `DATA.dq` or a note field.
- Fill IPO sections when date-current data is available from the hierarchy in `references/ipo-source-hierarchy.yaml`. Use official NSE/BSE/SEBI/registrar data first, Moneycontrol/Chittorgarh as source-labeled practical aggregators, and GMP/social/Telegram only as low-confidence context.
- Label GMP as `market chatter / unofficial`; never present GMP as official valuation. If a registrar page is JavaScript/CAPTCHA protected, include the official registrar link and mark it `manual verify`.
- Keep IPO, metals, and currency coverage suppressed or marked `Verify` only when source attempts fail or the item is not market-critical for the report date.
- Consolidate stale, unread, image-only, PDF-only, Telegram-blocked, login-required, and unavailable coverage into the existing Data Quality section.
- If a renderer expects numeric values such as percentages, use numeric `0.00` plus explanatory text elsewhere instead of a string that can break `toFixed()`.

Use icon-only circular navigation and voice controls with accessible labels and keyboard support. Avoid visible text navigation buttons and visible dropdown navigation in the final deck.

Use Lucide-style SVG icons for UI and financial semantics. In React implementations, `lucide-react` is acceptable. In the required single-file HTML PPT output, embed the SVG icon markup inline so the file works without external assets or runtime imports. Do not extract icons from generated images, do not use PNG/JPG icons unless explicitly provided, and do not invent official logos; use text badges for source names when official logo files are not available.

Use clean financial UI, source links, numeric values, charts, and compact sentiment/impact badges. Prefer candlesticks, close-line trend, VIX, FII/DII bars, option strike/OI bars, sector heatmaps, timelines, and sentiment/impact matrices over text-heavy slides. 3D-style icons may be used only when they improve comprehension. Avoid decorative clutter.

The final report must include a disclaimer: research support only; no guaranteed returns; consult a SEBI-registered adviser for personalized investment decisions.
