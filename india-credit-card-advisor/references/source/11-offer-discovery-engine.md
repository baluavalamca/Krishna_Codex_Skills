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
- Minimum transaction value
- Maximum benefit
- Exclusions
- Combination restrictions
- Source URL

## Refresh Rule

Offer data older than 3 days is stale. Fetch official data again before recommending.

## Warning

Many offers are targeted or require activation. Never guarantee availability unless the official source says it applies generally.
