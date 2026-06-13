# Data Refresh Process

## Refresh Frequency

- Card master: weekly
- Offer master: every 2–3 days
- Official card-specific query: on demand
- Regulatory references: weekly when relevant
- User profile: only when the user asks or approves

## Weekly Refresh Workflow

1. Load `data/issuer-source-registry.json`.
2. Visit official issuer sources.
3. Extract card details.
4. Extract fees, rewards, caps, exclusions, and offer terms.
5. Compare new data with existing `credit-card-master.json`.
6. Detect changes:
   - New card
   - Discontinued card
   - Fee change
   - Reward change
   - Exclusion change
   - Cap change
   - Lounge access change
   - Offer change
7. Mark important changes as `review_required`.
8. Update version and last verified date.
9. Save previous record version for audit.
10. Generate a refresh summary.

## On-Demand Refresh

When the user asks about a specific card or offer:
1. Check local freshness.
2. If stale or missing, fetch official information.
3. Validate fields.
4. Update local master.
5. Answer using fresh data.

## Change Control

Major changes should not silently overwrite records. Keep:
- Old value
- New value
- Source URL
- Extracted date
- Reviewer status
