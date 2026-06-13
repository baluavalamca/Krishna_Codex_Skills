---
name: ipo-analysis-report
description: Use when generating IPO research reports that analyze company business model, business scope, demand durability, sustainability, competitors, financial quality, valuation, IPO structure, risk factors, subscription sentiment, and a SEBI-safe final research view.
---

# IPO Analysis Report

## Core Rule

Generate research support, not personalized investment advice. Do not promise returns, do not treat GMP as official valuation, and do not claim to be a SEBI-registered adviser. Every material conclusion must be tied to evidence quality and source freshness.

Default market is India unless the user specifies another country. Default output is a detailed Markdown report with source links, evidence notes, scoring, and a final `Consider`, `Watch`, `Avoid`, or `Wait` research-support label. Generate HTML or slide-style output only when requested.

## When To Load References

- `references/source-hierarchy.md`: before researching sources, validating official documents, or resolving conflicting data.
- `references/data-acquisition-and-skill-routing.md`: before searching data, choosing tools, parsing offer documents, using current market data, or generating non-Markdown outputs.
- `references/parallel-research-strategy.md`: when the report needs to be produced quickly or the IPO requires multiple independent research streams.
- `references/report-design-system.md`: before generating PDF, HTML, PPT, or visual reports with charts, dashboards, themes, or layout requirements.
- `references/trusted-resources.md`: before searching external IPO, filing, market, peer, subscription, or report sources.
- `references/report-structure.md`: before writing the final report.
- `references/scoring-model.md`: before scoring, assigning the final label, or explaining valuation comfort.
- `references/red-flags.md`: when reviewing risk factors, financial quality, governance, cash flow, OFS, or valuation concerns.

## Workflow

1. Resolve the IPO identity:
   - Company name, country, exchange, issue type, issue window, and report intent.
   - If the IPO cannot be uniquely identified after research, ask one concise clarification.
2. Collect official documents first:
   - India: SEBI filings, NSE/BSE public issue pages, company DRHP/RHP/prospectus, exchange filings, company investor relations, registrar links.
   - Global fallback: securities regulator filings, exchange IPO page, company prospectus, company investor relations, registrar/transfer agent where applicable.
3. Route data collection through the available skills and tools:
   - Use `references/data-acquisition-and-skill-routing.md` to decide whether to use web search, Browser/Playwright, yfinance, Alpaca, PDF extraction, Gmail, document/report, or presentation skills.
   - Use `references/parallel-research-strategy.md` when dispatching independent agents for faster evidence gathering.
   - Use current web research for IPO status, dates, subscription, GMP context, listing, and regulatory/source pages.
   - Use PDF extraction for DRHP/RHP/prospectus tables, risks, objects, financials, peer disclosures, lock-in, and shareholding.
4. Collect peer and market context:
   - Listed peer annual reports, investor presentations, exchange filings, and audited financials.
   - Use aggregators only as source-labeled support, not as primary evidence.
   - Broker notes are opinion inputs only; do not let them override official documents.
5. Cross-check high-impact facts:
   - Price band, issue size, IPO timeline, investor category details, fresh issue vs OFS, use of proceeds, financials, peer valuation, subscription, anchor details, and listing/GMP context.
   - For Indian IPOs, include open date, close date, allotment date, refund initiation, demat credit date, listing date, anchor lock-in, promoter lock-in, pre-IPO investor lock-in, QIB, NII/HNI, bNII, sNII, retail, employee, and shareholder category details where available.
   - If the user says `HNS` or `SNS`, map them to the closest standard Indian IPO reporting categories: HNI/bNII for high-net-worth or large NII bids, and sNII for small NII bids. Preserve the user's requested label in notes when useful.
6. Analyze the business:
   - What the company does, how it earns, who pays, demand drivers, scope, sustainability, competitive advantage, and business model risks.
7. Analyze competitors:
   - Compare listed peers using growth, margins, returns, debt, cash flow, valuation, market share, and qualitative positioning.
   - Explain whether the IPO deserves a premium, discount, or neutral valuation against peers.
8. Score and conclude:
   - Use `references/scoring-model.md`.
   - Separate long-term business quality from listing-gain sentiment.
   - Include a SEBI-safe disclaimer in every final report.

## Evidence Contract

For each major claim, record:

- Source name
- Source link
- Access date
- Source type: official, company, aggregator, broker, media, or market chatter
- Confidence: high, medium, or low
- Freshness: current, issue-window, historical, stale, or unknown
- Report section supported

Official filings and exchange/regulator data override aggregators, broker pages, social sources, and GMP.

## Output Rules

The report must include:

- Executive verdict with final label and score.
- Company and business model.
- Company profile, history, key people, key locations, and global presence.
- Product portfolio, major brands, revenue share, and competitive product mapping.
- Scope of business.
- Demand analysis.
- Business sustainability.
- Competitor analysis.
- Financial quality.
- IPO structure.
- IPO timeline and investor category details.
- Valuation.
- Risk factors.
- Market sentiment.
- Sentiment analysis with color-coded positive/watch/risk signals.
- Pre-apply checklist.
- Final verdict with apply/buy case, reject/avoid case, and what would change the view.
- Scoring and final research view.
- Data acquisition log.
- Evidence notes and disclaimer.

Use clear tables and charts for product mix, revenue mix, margin trends, peer valuation, capacity utilization, risks, and scoring. Mark unavailable data as `Not found in reviewed sources` or `Manual verify required`; do not invent values.

## Safety And Language

- Say `research-support label`, not `buy call`.
- Say `Consider`, `Watch`, `Avoid`, or `Wait`, not guaranteed outcomes.
- Label GMP as `unofficial market chatter`.
- Say `consult a SEBI-registered adviser for personalized investment decisions`.
- If source coverage is weak, downgrade confidence and prefer `Watch` or `Wait`.
