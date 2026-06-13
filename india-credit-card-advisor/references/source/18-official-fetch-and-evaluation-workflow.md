# Official Fetch and Evaluation Workflow

## When to Fetch

Fetch official information when:
- Card is not in local master
- Local data is older than 7 days
- Offer data is older than 3 days
- Source URL is missing
- Confidence is low
- User asks for latest/current information
- User asks about a specific offer
- Data conflicts across sources

## Fetch Sources

Fetch from:
- Issuer card page
- MITC document
- Fees and charges page
- Reward programme terms
- Offer terms
- Official PDF
- RBI/regulatory source when compliance-related

## Extraction Steps

1. Identify card name and issuer.
2. Confirm active status.
3. Extract fees.
4. Extract rewards/cashback.
5. Extract category benefits.
6. Extract exclusions.
7. Extract caps.
8. Extract offer terms.
9. Extract validity dates.
10. Extract source metadata.
11. Normalize to schema.
12. Validate confidence.

## Evaluation Steps

For each card:
1. Calculate category fit.
2. Calculate gross value.
3. Deduct annual fee.
4. Apply caps.
5. Apply exclusions.
6. Adjust for confidence.
7. Produce final recommendation.

## Do Not Answer Confidently If

- Card status is unclear.
- Fees are unclear.
- Reward caps are unknown.
- Offer has expired.
- Offer is targeted and user eligibility is unknown.
- Source is unofficial.
