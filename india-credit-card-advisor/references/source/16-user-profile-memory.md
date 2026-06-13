# User Profile Memory Module

## Purpose

Capture user-approved local preferences and use them for future credit-card recommendations.

## Store Only With Permission

Save user details only when the user says:
- Save this
- Remember this
- Store this locally
- Use this next time
- Update my credit-card profile

## Allowed to Store

- Card name
- Card type
- Issuer name
- Approximate monthly spend
- Annual-fee comfort
- Preferred benefits
- Cards user likes
- Cards user dislikes
- Cards user wants to avoid
- Recommendation history
- User goals

## Never Store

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

## Files Used

- `data/user-profile.json`
- `data/user-card-wallet.json`
- `data/user-spend-profile.json`
- `data/user-preference-log.md`
- `data/recommendation-history.json`

## Update Rule

When updating user data:
1. Preserve old useful notes.
2. Update last_updated_on.
3. Do not store sensitive data.
4. Confirm what was saved.
