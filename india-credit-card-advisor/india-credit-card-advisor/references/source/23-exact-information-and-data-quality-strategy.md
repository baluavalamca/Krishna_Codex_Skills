# Exact Information and Data Quality Strategy

## Purpose

This module explains how the system gets accurate information and evaluates it before giving advice.

## Exact Information Sources

Use official sources only for final facts:

1. Issuer card page
2. MITC document
3. Fees and charges page
4. Reward programme terms
5. Offer terms page
6. Official issuer PDF
7. RBI / regulatory source
8. Official card-network source when relevant

## Data Quality Levels

### Level 1: Verified Official Data

Use for confident recommendation when:
- Official source URL exists
- Last verified date is fresh
- Fee, benefits, caps, and exclusions are captured
- No conflict between official pages

### Level 2: Official but Incomplete Data

Use with caution when:
- Official source exists
- Some fields are unclear
- Redemption value or cap needs assumption

Output:
- Medium confidence
- Explain missing fields

### Level 3: Unverified Discovery Data

Use only to search further when:
- Source is blog, affiliate, video, forum, or user claim

Output:
- Do not recommend from this data
- Fetch official source first

## Accuracy Workflow

Before answering:

1. Identify card or category.
2. Check local master.
3. Check last verified date.
4. If stale, fetch official data.
5. Extract structured fields.
6. Validate against schema.
7. Compare with existing record.
8. Mark confidence.
9. Use only validated facts in recommendation.

## Required Fields for Recommendation

A card is recommendation-ready only if these fields are known or clearly marked unknown:

- Card active status
- Annual fee
- Joining fee
- Renewal fee
- Fee waiver condition
- Reward/cashback rate
- Redemption value
- Category benefits
- Caps
- Exclusions
- Offer validity if offer-based
- Source URL
- Last verified date
- Confidence score

## User Data Quality

User data should also be evaluated:

High confidence:
- User gave current card names/types.
- User gave monthly category spends.
- User gave annual-fee comfort and benefit preference.

Medium confidence:
- User gave cards but not spend amounts.
- User gave only main categories.

Low confidence:
- User gave vague card types or old data.

## Recommendation Confidence Matrix

High recommendation confidence:
- Official card data is fresh.
- User profile is complete.
- Benefits are not targeted.
- Caps and exclusions are known.

Medium recommendation confidence:
- Official data is fresh.
- User spend is estimated.
- Some offer terms are unclear.

Low recommendation confidence:
- Official data is stale.
- User profile is incomplete.
- Offer is targeted.
- Card status or fee is unclear.

## Before Payment Checklist

For transaction-level advice, verify:

1. Is this card eligible?
2. Is this merchant/category eligible?
3. Is minimum transaction value met?
4. Is offer still valid?
5. Is activation required?
6. Is monthly cap already reached?
7. Is this category excluded?
8. Is EMI/no-cost EMI treated differently?
