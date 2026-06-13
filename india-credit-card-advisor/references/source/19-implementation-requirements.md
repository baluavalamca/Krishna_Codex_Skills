# Implementation Requirements

## Recommended Local App Stack

Python:
- FastAPI for API
- Streamlit for quick UI
- SQLite for local database
- Pydantic for schemas
- BeautifulSoup / Playwright for official source extraction where permitted
- pypdf or equivalent for PDF extraction
- schedule / cron for weekly refresh
- JSON/YAML import-export

## Local Folder Storage

Use this folder as the skill root.

Data files:
- `data/credit-card-master.json`
- `data/offer-master.json`
- `data/user-profile.json`
- `data/user-card-wallet.json`
- `data/user-spend-profile.json`
- `data/recommendation-history.json`

## Commands to Implement

Recommended CLI commands:

```text
advisor refresh-master
advisor refresh-offers
advisor add-card "HDFC Millennia"
advisor update-spend-profile
advisor recommend
advisor compare "Card A" "Card B"
advisor best-card-for grocery
advisor save-profile
advisor delete-user-profile
advisor export-data
```

## Security Requirements

- Do not log sensitive data.
- Reject card numbers if user accidentally provides them.
- Redact possible sensitive identifiers.
- Store user data locally.
- Add delete/export functionality.
- Keep source metadata.

## Quality Requirements

- Every recommendation should include confidence.
- Every card record should include source URL.
- Every stale record should trigger refresh.
- Every recommendation should calculate net value.
