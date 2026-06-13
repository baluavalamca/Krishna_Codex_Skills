# Feedback and Learning Loop

## Purpose

Improve recommendations over time using customer feedback without storing sensitive data.

## Feedback to Collect

Safe feedback:
- Recommendation was useful or not
- Card used for category
- Expected reward received: yes/no
- Offer worked: yes/no
- Category where reward failed
- Customer preference changed
- Card added or removed

Do not collect:
- Full card number
- Transaction ID
- Statement image unless redacted
- OTP/CVV/PIN
- Bank login
- Full PAN/Aadhaar

## Feedback Workflow

When customer gives feedback:

1. Identify feedback type:
   - reward_received
   - reward_not_received
   - offer_worked
   - offer_failed
   - card_added
   - card_removed
   - preference_changed
2. Save safe feedback in `data/recommendation-history.json` or `data/user-preference-log.md`.
3. If reward failed, run Reward Failure Diagnosis Mode.
4. If offer failed, mark offer as lower confidence until revalidated.
5. If customer preference changed, update user profile.
6. Use feedback in future recommendations.

## Example

Customer:
“I used SBI Cashback for grocery but cashback did not come.”

Advisor:
- Do not ask for card number.
- Ask merchant name, approximate category, transaction month, and whether cashback cap may have been reached.
- Check official exclusions and MCC uncertainty.
- Explain possible reasons.
- Update recommendation notes if needed.

## Learning Rule

If multiple users report the same offer failed:
- Mark offer confidence as medium/low.
- Require official revalidation.
- Add warning in future advice.
