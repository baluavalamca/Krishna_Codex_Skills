# Parallel Research Strategy

Use this mode when the user wants a fast but detailed IPO report, or when the IPO needs multiple independent research streams. The coordinator owns the final report. Parallel agents gather evidence only; they should not independently issue final `Consider`, `Watch`, `Avoid`, or `Wait` labels.

## Best Strategy

Use a coordinator-plus-specialists model:

1. Coordinator resolves the exact IPO, market, date window, output format, and report deadline.
2. Coordinator dispatches independent research agents with narrow scopes.
3. Agents return structured evidence packs, not prose-only opinions.
4. Coordinator reconciles conflicts using the source hierarchy.
5. Coordinator writes the final report, scoring, disclaimer, and data acquisition log.
6. Validator/QA pass checks required sections, source coverage, risk wording, GMP caveats, and output quality.

## Recommended Parallel Agents

| Agent | Scope | Best tools / skills | Required return |
|---|---|---|---|
| Official Filing Agent | SEBI/NSE/BSE/company/registrar source discovery, DRHP/RHP/prospectus links, issue terms | Web search, Browser/Playwright, `indian-market-report` source hierarchy | Official source pack with URLs, dates, confidence |
| Prospectus Extraction Agent | Business model, objects of issue, risks, financial tables, shareholding, lock-in, related-party transactions | `pdf` skill, PDF text/table extraction, page references | Extracted facts with section/page/table references |
| IPO Calendar And Subscription Agent | Open/close date, allotment, refund, demat credit, listing, anchor date, QIB/NII/HNI/bNII/sNII/retail/employee/shareholder data | NSE/BSE, registrar, Moneycontrol/Chittorgarh as labeled support | Timeline and category tables with source priority |
| Business And Demand Agent | Industry size, demand drivers, customer behavior, cyclicality, scope, sustainability | RHP industry section, company site, official/credible industry sources | Demand thesis, sustainability thesis, risks |
| Competitor And Valuation Agent | Listed peers, market cap, P/E, EV/EBITDA, P/S, margins, ROE/ROCE, debt, cash flow | RHP peer table, yfinance, exchange filings, aggregators as support | Peer table, valuation comparison, source notes |
| Governance And Red Flags Agent | Promoter selling, OFS, related parties, litigation, auditor issues, accounting/cash-flow red flags | RHP risk/legal/RPT/audit sections, exchange filings | Red-flag register with severity |
| Sentiment Agent | Subscription trend, anchor investor quality, GMP, media/broker context | Official exchange subscription where available, aggregators, broker notes, GMP sites as low confidence | Sentiment summary with GMP clearly labeled unofficial |
| Output QA Agent | Required sections, disclaimer, evidence log, source conflicts, formatting | Report validator, `report-structure.md`, `scoring-model.md` | QA checklist and missing-field list |

## Agent Prompt Contract

Each agent prompt must include:

- Exact IPO name and market.
- Scope boundaries.
- Source hierarchy to follow.
- Fields to extract.
- Required output table shape.
- Instruction to mark missing fields as `Not found in reviewed sources`.
- Instruction to avoid final investment advice.

Each agent must return:

| Field | Requirement |
|---|---|
| Facts found | Bullet/table facts only |
| Source links | URLs for every material claim |
| Confidence | High, medium, or low |
| Freshness | Current, issue-window, historical, stale, or unknown |
| Conflicts | Any disagreement between sources |
| Missing fields | Attempted but unavailable data |
| Notes | Extraction caveats, blocked pages, manual-verify items |

## Conflict Resolution

- Official regulator/exchange/company documents win over aggregators.
- RHP/DRHP financials win over websites and market portals.
- Registrar/exchange data wins for allotment/listing/subscription fields when available.
- If official pages are blocked, use aggregators temporarily and mark `Manual verify required`.
- GMP is never used to improve the fundamental score; it is only sentiment context.

## Fast Report Mode

For a quick report, dispatch four agents:

1. Official Filing + Calendar Agent.
2. Prospectus Extraction + Red Flags Agent.
3. Competitor + Valuation Agent.
4. Business Demand + Sentiment Agent.

Coordinator then writes the final report and runs QA.

## Deep Report Mode

For the best report, dispatch all eight recommended agents. Use this for large mainboard IPOs, high-interest IPOs, or when the user asks for a full investment-style report.

## Guardrails

- Do not let multiple agents edit the final report at the same time.
- Do not let agents use unsourced assertions.
- Do not average conflicting data blindly.
- Do not let any agent treat GMP, Telegram, or social media as official evidence.
- Do not use `Consider` if official source coverage is weak.
