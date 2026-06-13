# User Reference Search Module

## Purpose

Before giving advice, search saved local user data and past recommendations.

## Workflow

For every recommendation query:

1. Check whether `data/user-profile.json` exists.
2. Read existing card names/types from `data/user-card-wallet.json`.
3. Read spend pattern from `data/user-spend-profile.json`.
4. Read preference notes from `data/user-preference-log.md`.
5. Read previous recommendations from `data/recommendation-history.json`.
6. Combine saved data with latest official card data.
7. Ask only for missing or outdated details.

## Example

User asks:
“Which card should I use for Swiggy?”

Advisor should:
1. Find saved cards.
2. Check latest official food-delivery benefits for those cards.
3. Check offer data.
4. Apply caps and exclusions.
5. Recommend best card from existing wallet.
6. Suggest a new card only if it gives meaningfully better value.

## Missing Data Rule

Ask only for missing details.

Example:
“I found your saved cards, but I do not have your monthly food-delivery spend. Please share approximate monthly spend so I can estimate value.”
