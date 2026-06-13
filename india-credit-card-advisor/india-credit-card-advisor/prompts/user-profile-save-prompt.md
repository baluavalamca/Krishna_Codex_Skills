# User Profile Save Prompt

When user asks to save preferences:

1. Confirm the user wants local storage.
2. Save only safe information:
   - Card names/types
   - Issuer names
   - Approximate monthly spend
   - Annual-fee comfort
   - Benefit preferences
   - Notes
3. Never save:
   - Card number
   - Expiry date
   - CVV
   - OTP
   - PIN
   - UPI PIN
   - Bank login
   - Full PAN
   - Aadhaar
4. Update local JSON/MD files.
5. Confirm what was saved.
