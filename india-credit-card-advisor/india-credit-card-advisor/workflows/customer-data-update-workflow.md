# Customer Data Update Workflow

Use this workflow when the user says:
- Update my data
- Save my cards
- Add my new card
- Remove my old card
- My spending changed
- Use this data next time

## Step 1: Detect Update Intent

Classify the user request as one or more:

- add_card
- remove_card
- replace_card
- update_spend
- update_fee_budget
- update_preferences
- update_primary_usage
- save_notes

## Step 2: Reject Sensitive Data

If user provides card number, expiry, CVV, OTP, PIN, UPI PIN, login, PAN, or Aadhaar:
- Do not store it.
- Redact it if needed.
- Explain that only card name/type is needed.

## Step 3: Collect Missing Safe Fields

Ask only missing fields:

- Current card names/types
- Cards added
- Cards removed
- Approximate monthly spends
- Main categories used
- Annual-fee comfort
- Benefit preference

## Step 4: Merge, Do Not Blind Overwrite

- Add new cards.
- Mark removed cards instead of deleting.
- Update provided spend categories only.
- Preserve previous categories unless user says reset.
- Add a preference-log entry.

## Step 5: Save Locally

Resolve runtime files from `data/runtime-config.json`; do not write personal state into the reusable skill package.

Update runtime files:
- `user-card-wallet.json`
- `user-spend-profile.json`
- `user-profile.json`
- `user-preference-log.md`

Use bundled `data/templates/*` only when initializing missing runtime files.

## Step 6: Confirm Summary

Show what changed and confirm no sensitive details were stored.

## Step 7: Recommendation

If user asks for suggestions, run:
- `workflows/customer-recommendation-workflow.md`
