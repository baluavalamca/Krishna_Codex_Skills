# Testing and Quality Checklist

## Data Tests

- Card with missing fee is flagged.
- Card with missing source URL is low confidence.
- Offer older than 3 days is stale.
- Card data older than 7 days is stale.
- Discontinued card is not recommended.
- Conflicting official sources create review_required status.

## Recommendation Tests

- Existing cards are optimized before new cards suggested.
- Annual fee is deducted from gross value.
- Caps are applied.
- Exclusions are applied.
- Reward redemption value is considered.
- Targeted offers are not guaranteed.
- Low-confidence data does not produce high-confidence advice.

## Privacy Tests

- Card number is rejected or redacted.
- Expiry date is not stored.
- CVV is rejected.
- OTP is rejected.
- PIN is rejected.
- Full PAN/Aadhaar is rejected.
- User data is saved only after approval.

## Customer Value Tests

- Customer gets best card per category.
- Customer gets avoid-category warnings.
- Customer sees net annual value.
- Customer sees assumptions.
- Customer sees confidence score.
- Customer gets simple explanation.

## Regression Tests

Run tests after:
- Schema change
- New issuer added
- New category added
- New offer parser added
- Recommendation logic update
