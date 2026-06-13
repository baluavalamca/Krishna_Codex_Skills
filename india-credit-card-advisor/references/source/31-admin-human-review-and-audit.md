# Admin Human Review and Audit

## Purpose

Prevent wrong recommendations when official data is unclear or conflicting.

## When Human Review Is Required

Mark `review_required` when:
- Official sources conflict.
- Fee is unclear.
- Reward cap is missing.
- Exclusion list is incomplete.
- Offer validity is unclear.
- Card active/discontinued status is unclear.
- Extraction confidence is low.
- PDF extraction failed.
- User feedback suggests official terms may have changed.

## Review Record

Each review item should include:
- Card name
- Issuer
- Field in question
- Old value
- New extracted value
- Source URLs
- Extracted date
- Reviewer note
- Decision
- Approved/rejected status

## Audit Logs

Maintain logs for:
- Card master changes
- Offer master changes
- User profile updates
- Recommendation history
- Manual overrides
- Source refresh failures

Do not log sensitive data.
