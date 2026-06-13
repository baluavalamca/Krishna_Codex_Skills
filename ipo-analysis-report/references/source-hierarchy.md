# Source Hierarchy

## India-First Sources

Use sources in this order:

1. SEBI public issue filings for DRHP, RHP, final prospectus, observations, and official offer documents: `https://www.sebi.gov.in/filings/public-issues.html`.
2. NSE public issue and offer-document pages for current/forthcoming issues, RHP links, summary documents, and listing details: `https://www.nseindia.com/products-services/public-offer-documents`.
3. BSE public issue pages for live, forthcoming, and listed public issue details: `https://www.bseindia.com/publicissue.html`.
4. Company investor relations and official IPO pages.
5. Registrar or allotment portals such as KFintech, MUFG Intime / Link Intime, Bigshare, or issue-specific registrar pages.
6. Listed peer annual reports, investor presentations, and exchange filings.
7. Trusted practical aggregators such as Moneycontrol, Chittorgarh, Screener, Tijori, Trendlyne, and broker IPO pages.
8. News, Telegram, social media, and GMP pages only as low-confidence context.

## Global Fallback

When the IPO is outside India, use:

1. Local securities regulator filing system, such as SEC EDGAR for the US.
2. Primary exchange IPO/listing page.
3. Company prospectus, registration statement, investor relations, and official press releases.
4. Transfer agent or registrar information where applicable.
5. Listed peer filings and investor presentations.
6. Reputable financial data providers and media as labeled support.

For US IPOs, start with SEC EDGAR search and company S-1/F-1/424B filings: `https://www.sec.gov/edgar/search/`.

## Source Rules

- Official regulator, exchange, and company filings override every other source.
- Aggregators are acceptable for discovery and practical fields such as calendars, subscription snapshots, registrar links, and peer lists, but must be labeled.
- Broker notes are opinion sources. Use them to understand market expectations, not to establish facts.
- GMP must always be labeled `unofficial market chatter`; never treat GMP as official valuation or a reliable listing forecast.
- If registrar pages are JavaScript or CAPTCHA protected, include the official link and mark the field `Manual verify required`.
- If sources conflict, use the official source and record the conflict in the evidence notes.

## Required Cross-Checks

Verify these facts from at least one official source where available:

- IPO company legal name.
- Issue dates.
- Price band.
- Lot size.
- Issue size.
- Anchor bidding date.
- IPO open date.
- IPO close date.
- Basis of allotment date.
- Refund initiation date.
- Demat credit date.
- Listing date.
- Fresh issue and OFS split.
- Objects of the issue.
- Promoter and investor selling.
- Pre-IPO and post-IPO shareholding.
- Anchor investor lock-in or lock-up period.
- Promoter lock-in or post-issue lock-in period.
- Pre-IPO shareholder lock-in period.
- QIB, NII/HNI, bNII, sNII, retail, employee, and shareholder reservation/subscription data.
- Financial statements.
- RHP/DRHP risk factors.
- Listing exchange.

## IPO Timeline And Category Rules

- Use official offer documents, exchange pages, registrar pages, and basis-of-allotment notices first for dates.
- Use aggregators only for practical timeline fields when official pages are unavailable or blocked, and label the source.
- Locking period usually appears as lock-in or lock-up in official documents; report the exact official term and who it applies to.
- Subscription category names vary by source. Normalize Indian IPO categories as QIB, NII/HNI, bNII, sNII, retail, employee, and shareholder where available.
- If the user says `HNS`, treat it as HNI/bNII context unless the source defines it differently.
- If the user says `SNS`, treat it as sNII context unless the source defines it differently.
- If a category does not apply to a specific IPO, mark it `Not applicable`.
- If a category exists but data is not available in reviewed sources, mark it `Not found in reviewed sources`.
