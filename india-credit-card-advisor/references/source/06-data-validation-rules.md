# Data Validation Rules

## Mandatory Validation Before Recommendation

Validate:

1. Card is active.
2. Joining fee is current.
3. Annual / renewal fee is current.
4. Fee waiver condition is current.
5. Reward or cashback rate is current.
6. Reward redemption value is known or estimated with warning.
7. Category benefits are current.
8. Monthly and annual caps are captured.
9. Exclusions are captured.
10. Offer validity is captured.
11. Activation requirement is captured.
12. Targeted-offer status is captured.
13. MCC/category uncertainty is disclosed.
14. Official source URL exists.
15. Last verified date is within allowed freshness period.

## Freshness Rules

- Card data is fresh for 7 days.
- Offer data is fresh for 3 days.
- If freshness is expired, fetch official data again.

## Confidence Score

High:
- Official source available
- Required fields captured
- Verified within freshness period
- No conflicting terms

Medium:
- Official source available
- Some fields unclear
- Minor assumptions used

Low:
- Missing fields
- Missing source
- Conflicting terms
- Stale data
- Targeted or unclear offer

## Rule

Never provide high-confidence recommendation using low-confidence data.
