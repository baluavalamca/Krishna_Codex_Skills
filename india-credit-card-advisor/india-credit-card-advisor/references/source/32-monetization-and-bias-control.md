# Monetization and Bias Control

## Purpose

Ensure recommendations remain customer-first.

## Bias Risks

If the product later uses affiliate/referral partnerships, there is a risk of recommending cards that pay commission instead of cards that serve the customer best.

## Rules

1. Rank cards by customer net value, not commission.
2. Disclose if a recommendation has commercial relationship.
3. Do not hide better non-affiliate cards.
4. Do not recommend high-fee cards unless value supports it.
5. Show assumptions and alternatives.
6. Allow customer to choose low-fee or lifetime-free preference.
7. Keep a field for `commercial_relationship` separate from recommendation score.

## Recommendation Score Must Exclude Commission

The core recommendation score must use:
- Net annual value
- Category fit
- Fee affordability
- Redemption simplicity
- Confidence score
- User preference fit

Not:
- Affiliate payout
- Partner priority
- Sponsored placement

## Disclosure

If commercial relationship exists, show:

“This card may have a commercial relationship with the platform, but the recommendation is based on estimated customer value and stated preferences.”
