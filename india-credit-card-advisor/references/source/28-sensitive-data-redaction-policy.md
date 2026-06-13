# Sensitive Data Redaction Policy

## Purpose

Reject, redact, and never store sensitive data.

## Data Never Needed

The credit-card advisor never needs:
- Full card number
- Expiry date
- CVV
- OTP
- PIN
- UPI PIN
- Bank login
- Full PAN
- Aadhaar
- Unredacted statement

## If User Provides Sensitive Data

1. Do not store it.
2. Redact it in logs/output.
3. Explain that only card name/type is needed.
4. Continue using safe details only.

## Example Response

“Please do not share card numbers, expiry dates, CVV, OTP, PIN, or banking credentials. I only need the card name or card type, such as HDFC Millennia or SBI Cashback.”

## Detection Guidance

Implementation should detect common patterns:
- 13–19 digit numbers that look like card numbers
- CVV-like 3–4 digit codes near terms like CVV/CVC
- Expiry formats like MM/YY near card context
- OTP/PIN keywords
- PAN/Aadhaar keywords

## Storage Rule

Before writing any local file, run a redaction check.
