# Offer Discovery Engine

## Purpose

Track short-term and merchant-specific offers.

## Offer Types

- Food delivery
- Grocery
- Dining
- Online shopping
- Offline shopping
- Fuel
- Movies
- Travel
- EMI
- No-cost EMI
- Merchant-specific discount
- Bank sale offer
- UPI on RuPay credit card

## Required Checks

For each offer, check:
- Validity start and end
- Activation requirement
- Targeted offer status
- Card BIN/card variant eligibility
- Card network eligibility: Visa, Mastercard, RuPay, Amex, Diners
- Corporate/commercial card exclusion
- RuPay UPI exclusion or inclusion
- Minimum transaction value
- Eligible transaction type: full swipe, EMI, no-cost EMI, UPI, wallet, app, website, in-store
- Maximum benefit
- Coupon code or auto-applied checkout rule
- Per-card, per-user, per-month, or per-offer velocity cap
- Fulfilment type: instant discount, statement credit, merchant wallet, voucher, reward points
- Fulfilment timeline
- Exclusions
- Combination restrictions
- Source URL

## Refresh Rule

Offer data older than 3 days is stale. Fetch official data again before recommending.

## Warning

Many offers are targeted or require activation. Never guarantee availability unless the official source says it applies generally.
