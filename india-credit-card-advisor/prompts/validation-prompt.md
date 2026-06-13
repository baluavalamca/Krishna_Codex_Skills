# Validation Prompt

Validate a credit-card record before recommendation.

Check:
- Active status
- Official source URL
- Freshness
- Fees
- Rewards
- Redemption value
- Category benefits
- Caps
- Exclusions
- Offer validity
- Targeted status
- MCC uncertainty
- Confidence score

Return:
- valid_for_recommendation: true/false
- confidence_score
- missing_fields
- risks
- required_refresh
- reviewer_notes
