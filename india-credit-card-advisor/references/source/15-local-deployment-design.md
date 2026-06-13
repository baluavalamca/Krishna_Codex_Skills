# Local Deployment Design

## Option 1: Simple Local Skill

Use:
- Markdown files
- JSON files
- Manual refresh
- AI assistant reads `main.md`

Best for:
- Personal use
- Early prototype
- Skill-only workflow

## Option 2: Local CLI

Use:
- Python
- JSON files
- Local commands:
  - refresh-master
  - add-user-card
  - update-spend-profile
  - recommend
  - compare-card
  - find-offers

Best for:
- Codex / Claude Code implementation
- Developer workflow

## Option 3: Local Web App

Use:
- Python FastAPI or Streamlit
- SQLite
- Local JSON import/export
- Admin review page
- Search and recommendation UI

Best for:
- Small team
- Advisor demo
- Practical daily use

## Option 4: Production Upgrade

Use:
- PostgreSQL
- Crawler service
- Document store
- Vector search
- Rules engine
- User consent service
- Audit logs
- Admin review dashboard
- Encryption
- Monitoring

Best for:
- Public product
- Commercial advisor
- Bank/issuer partnership use case
