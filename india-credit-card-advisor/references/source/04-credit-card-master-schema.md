# Credit Card Master Schema

Use `schemas/credit-card.schema.json` as the implementation schema.

## Required Fields

Each card should capture:

- Card identity
- Issuer
- Active/discontinued/invite-only status
- Network
- Card type
- Fees
- Waiver rules
- Rewards
- Cashback
- Redemption value
- Category benefits
- Caps
- Exclusions
- Lounge access
- Fuel waiver
- Movie benefits
- Travel benefits
- UPI support
- Forex markup
- Offer rules
- Source metadata
- Confidence score

## Rule-Based Storage

Avoid storing benefits only as paragraphs.

Bad:
“Good for grocery and fuel.”

Good:
```json
{
  "category": "grocery",
  "benefit_type": "cashback",
  "benefit_value": "5%",
  "monthly_cap": 500,
  "source_url": "official URL",
  "confidence_score": "high"
}
```

## Normalized Spend Categories

- food_delivery
- grocery
- dining
- online_shopping
- offline_shopping
- fuel
- movies
- books
- travel_flights
- travel_hotels
- utilities
- insurance
- rent
- education
- healthcare
- upi
- international_spend
- wallet_loading
- government_payments
- gold
- gaming
- other

## Important

Always store exclusions. A card recommendation without exclusions is incomplete.
