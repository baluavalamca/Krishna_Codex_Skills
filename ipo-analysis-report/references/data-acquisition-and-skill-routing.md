# Data Acquisition And Skill Routing

Use this file before collecting IPO data. Do not use every skill mechanically; route each task to the skill or tool that gives the highest-confidence evidence with the least noise.

## Best Available Skills And Tools

| Need | Primary route | When to use | Output to record |
|---|---|---|---|
| Official Indian IPO documents | Web search + `indian-market-report` IPO source hierarchy | SEBI/NSE/BSE/company/registrar source discovery and validation | URL, source tier, access date, confidence |
| DRHP/RHP/prospectus extraction | `pdf` skill | Offer documents, risk factors, financial tables, objects, lock-in/shareholding tables | Extracted section, page/table reference, confidence |
| Dynamic or protected pages | Browser plugin or `playwright` skill | NSE/BSE dynamic pages, registrar pages, subscription pages, screenshots, manual verification | Screenshot/URL, blocked status, extracted fields |
| Market price and peer data | `mcp__yfinance` when available | Listed peer market cap, price history, valuation support, ticker discovery | Ticker, query date, metric, source label |
| US/public equity market data | Alpaca when available | US IPO peer trading data, latest bars, snapshots, corporate actions | Symbol, metric, timestamp, feed |
| Broker/research emails | Gmail skill only when user asks or authorizes | Broker IPO notes, subscription alerts, allotment emails | Sender, date, source type, caveat |
| Final Markdown report | Native IPO skill | Default output | Report plus evidence table |
| DOCX report | `doc` skill | User asks for Word/client-ready report | Render/format validation notes |
| PDF report | `pdf` skill | User asks for PDF or printable report | Rendered page validation |
| HTML/PPT/slides | `universal-presentation-architect`, Presentations, or relevant deck skill | User asks for visual report, slides, executive deck, or PPTX | Design/output validation |

## Search Sequence For Indian IPOs

1. Identify the exact IPO:
   - Search by company legal name, brand name, and `IPO DRHP RHP`.
   - Confirm whether it is mainboard, SME, NSE, BSE, or both.
2. Official document search:
   - SEBI public issue filings for DRHP/RHP/final offer document.
   - NSE public issue and corporate filing pages.
   - BSE public issue page.
   - Company investor relations or IPO page.
   - Registrar page for allotment and status.
3. Calendar and category search:
   - Open date, close date, anchor date, allotment date, refund date, demat credit date, listing date.
   - QIB, NII/HNI, bNII, sNII, retail, employee, shareholder reservation and subscription.
   - Lock-in/lock-up dates for anchor, promoter, and pre-IPO shareholders.
4. Business and sustainability search:
   - DRHP/RHP business overview, industry overview, objects of issue, risk factors, financial statements, related-party transactions, management discussion.
   - Company website and investor presentation where available.
5. Peer and valuation search:
   - Peer names from RHP/DRHP first.
   - Cross-check listed peer metrics using filings, exchange data, yfinance, or trusted aggregators.
6. Sentiment search:
   - Subscription from official exchanges where available.
   - Aggregator subscription snapshots as labeled support.
   - GMP only as unofficial market chatter.

## Search Sequence For US Or Global IPOs

1. Use regulator filings first:
   - US: SEC EDGAR S-1, S-1/A, F-1, 424B prospectus, and company filings.
   - Other markets: local securities regulator and primary exchange.
2. Use company investor relations and prospectus pages.
3. Use exchange listing pages and official IPO calendars.
4. Use yfinance or Alpaca for listed peer market data.
5. Use reputable financial media only to fill context gaps and label it as media.

## PDF Extraction Checklist

From the DRHP/RHP/prospectus, extract:

- Business overview and product/service lines.
- Product portfolio, major brands, variants, and use cases.
- Segment-wise revenue and revenue share.
- Top product, top brand, or top customer-product contribution where disclosed.
- Domestic/export split and customer-channel mix.
- Competitive products, named peers, and product-category competitors from industry/RHP sections.
- Industry overview and demand drivers.
- Objects of the issue.
- Fresh issue and OFS split.
- Promoter and selling shareholder details.
- Capital structure and shareholding pattern.
- Lock-in/lock-up sections.
- Financial statements and restated financial information.
- Revenue segmentation.
- Customer/supplier concentration.
- Capacity utilization and under-utilization reasons.
- Raw material dependency and supplier/country concentration.
- Related-party transactions.
- Legal proceedings.
- Risk factors.
- Peer comparison and valuation disclosures.

Record page numbers when possible. If extraction is uncertain, mark `Manual verify required`.

## Market Data Rules

- Prefer official exchange data when available.
- Use yfinance for listed peer price, market cap, historical price, and ticker discovery when official exchange extraction is slow or blocked.
- Use Alpaca mainly for US-listed peers or US market snapshots.
- Never let live market data override official offer-document financials.
- Label Yahoo Finance and Alpaca as market-data support sources.

## Data Acquisition Log

Every final report must include a compact log:

| Source / Skill | Purpose | Result | Confidence | Notes |
|---|---|---|---|---|

Examples:

- `SEBI filings`: RHP verification, high confidence.
- `pdf skill`: Extracted risk factors and financial tables, medium/high confidence depending on table quality.
- `Browser/Playwright`: Registrar page blocked by CAPTCHA, manual verify required.
- `yfinance`: Peer market cap and price history support, medium confidence.
- `Moneycontrol/Chittorgarh`: Calendar/subscription cross-check, medium confidence.

## Conflict Handling

- Official regulator/exchange/company documents win over aggregators.
- Offer-document financials win over aggregator financial tables.
- If source dates differ, report both and label the official one as primary.
- If a field cannot be verified, keep it in the report as `Not found in reviewed sources` with the attempted sources.
