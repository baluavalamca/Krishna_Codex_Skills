# Privacy, Consent, and Retention Policy

## Purpose

Protect customer privacy while allowing useful local personalization.

## Data Minimization

Store only what is needed:

Allowed:
- Card name/type
- Issuer name
- Approximate monthly spend
- Annual-fee comfort
- Benefit preference
- Cards user likes/dislikes
- Recommendation history
- Safe feedback

Not allowed:
- Full card number
- Expiry date
- CVV
- OTP
- PIN
- UPI PIN
- Bank login
- Full PAN
- Aadhaar
- Unredacted statements

## Consent

Before saving profile data, ask:

“I can save only safe information locally: card names/types, spending categories, annual-fee comfort, and preferences. I will not store card number, expiry date, CVV, OTP, PIN, PAN, Aadhaar, or banking credentials. Should I update your local profile?”

If the user explicitly says “Save this” or “Update my data,” consent is implied for safe local fields only.

## Retention

Recommended local retention:
- User card wallet: until user deletes or updates it.
- Spend profile: review every 90 days.
- Recommendation history: keep 12 months by default.
- Feedback log: keep 12 months by default.
- Old card master versions: keep for audit as needed.

## User Controls

Implement commands:
- update my data
- show my saved data
- delete my saved data
- export my saved data
- reset my spend profile
- remove this card
- mark this card inactive

## Local Storage Security

If implemented as an app:
- Store locally by default.
- Use encryption at rest where practical.
- Avoid logging user profile data.
- Avoid sending profile data to third-party services unless explicitly approved.
- Keep secrets out of Markdown and JSON files.
