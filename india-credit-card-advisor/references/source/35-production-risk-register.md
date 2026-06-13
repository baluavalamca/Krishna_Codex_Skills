# Production Risk Register

## Risk 1: Outdated Card Data

Impact:
Wrong recommendation.

Mitigation:
- Freshness checks
- Official refresh
- Confidence score
- Human review

## Risk 2: Incorrect PDF Extraction

Impact:
Wrong fee/reward/exclusion.

Mitigation:
- Schema validation
- Manual review
- Source snippets
- Change detection

## Risk 3: Targeted Offers Misrepresented

Impact:
Customer expects offer but does not receive it.

Mitigation:
- Targeted-offer flag
- Activation warning
- Validity check
- Confidence reduction

## Risk 4: Sensitive Data Accidentally Stored

Impact:
Privacy/security issue.

Mitigation:
- Redaction policy
- Sensitive data detector
- Safe storage schema
- Logs without secrets

## Risk 5: Customer Overspends for Rewards

Impact:
Financial harm.

Mitigation:
- Responsible credit guidance
- Net value explanation
- Full bill payment warning
- Avoid reward-chasing advice

## Risk 6: Affiliate Bias

Impact:
Loss of trust.

Mitigation:
- Separate commercial relationship from ranking
- Customer-value-first scoring
- Disclosure

## Risk 7: Legal/Compliance Gap

Impact:
Regulatory or privacy issue.

Mitigation:
- Compliance review
- Source-of-truth policy
- Consent and retention policy
- No unauthorized credit approval claims

## Risk 8: MCC Mismatch

Impact:
Reward not credited.

Mitigation:
- MCC warning
- Reward failure diagnosis
- Merchant/category uncertainty score
