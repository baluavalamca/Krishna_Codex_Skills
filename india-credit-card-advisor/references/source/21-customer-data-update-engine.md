# Customer Data Update Engine

## Purpose

This module handles customer commands like:

- “Update my data”
- “Add this card to my profile”
- “Remove this card”
- “I got a new card”
- “My spending changed”
- “I now mostly use Swiggy and groceries”
- “Save this for next time”
- “Change my annual fee budget”
- “Update my preferred categories”

The advisor must update local user files safely and use the updated profile for future recommendations.

## Important Language Note

If the user says “cars” but the context is credit cards, interpret it as “cards” unless the user clearly means vehicles.

## Files Updated

The update engine can update:

- `data/user-profile.json`
- `data/user-card-wallet.json`
- `data/user-spend-profile.json`
- `data/user-preference-log.md`
- `data/recommendation-history.json`

It must never update or store:

- Full card number
- Expiry date
- CVV
- OTP
- PIN
- UPI PIN
- Bank login
- Full PAN
- Aadhaar
- Unredacted statement data

## Update Command Workflow

When user says “Update my data”:

1. Tell the user what safe data can be updated.
2. Ask for only the missing information.
3. Collect safe fields:
   - Current card names or card types
   - New cards added
   - Cards removed or no longer used
   - Monthly spend by category
   - Main usage categories
   - Annual-fee comfort
   - Benefit preference
   - Cards user wants to avoid
   - Notes
4. Confirm local save intent.
5. Update JSON/MD files.
6. Show a short update summary.
7. Re-run recommendation if the user asked for advice.

## Minimal Question Set

If the user simply says “Update my data,” ask:

1. Which credit cards do you currently have? Card name/type only.
2. Did you add or remove any cards?
3. What are your main monthly spending categories now?
4. Approximate monthly spend for those categories?
5. What is your annual-fee comfort?
6. Do you prefer cashback, rewards, travel, fuel, movies, UPI, or simple redemption?
7. Should I save this locally for future recommendations?

## Card Wallet Update Rules

### Add Card

If a new card is provided:
- Add it to `data/user-card-wallet.json`.
- Store card name/type and issuer if known.
- Do not require network unless user knows it.
- Do not ask for card number or expiry date.

### Remove Card

If user says they no longer have a card:
- Do not delete silently.
- Mark it as:
  - `status`: `removed_by_user`
  - `removed_on`: current date
- Keep old recommendation history for audit.

### Replace Card

If user says they replaced one card with another:
- Mark old card as `replaced_by_user`.
- Add new card.
- Add note in `user-preference-log.md`.

### Update Main Usage

If user says they mostly use a card for a category:
- Add or update `primary_use`.
- Example: `["food_delivery", "grocery"]`

## Spend Profile Update Rules

If user provides monthly spend:
- Update only provided categories.
- Keep existing categories unchanged unless user says reset.
- Store spend as approximate estimate.
- Add `last_updated_on`.

If user says spending changed but does not provide amounts:
- Ask for approximate monthly amount only for changed categories.

## Preference Update Rules

Update `data/user-profile.json` for:
- Annual fee comfort
- Cashback/reward/travel/fuel/movie/UPI preference
- Avoid high-fee cards
- Prefer lifetime-free cards
- Avoid complex redemption

## Local Save Confirmation

Before saving, say:

“I can save only safe information locally: card names/types, spending categories, annual-fee comfort, and preferences. I will not store card number, expiry date, CVV, OTP, PIN, or login details. Should I update your local profile?”

If user already said “save/update my data,” proceed without asking again, but still avoid sensitive fields.

## Update Summary Format

After update, respond:

```text
Updated your local credit-card profile.

Cards:
- Added:
- Removed:
- Updated usage:

Spending profile updated:
- Food delivery:
- Grocery:
- Fuel:

Preferences updated:
- Annual fee comfort:
- Benefit preference:

I did not store any card number, expiry date, CVV, OTP, PIN, or bank credentials.
```

## Recommendation Trigger

After data update, if the user asks:
- “Now suggest”
- “Recommend”
- “Which card should I use”
- “What should I change”

Then:
1. Search updated user profile.
2. Refresh official card data if stale.
3. Run existing-card optimizer.
4. Suggest new cards only if needed.
5. Save recommendation history if allowed.

## Example

User:
“I had HDFC Millennia and SBI Cashback. Now I also got ICICI Amazon Pay and Axis Ace. I mostly use food delivery, grocery, online shopping and fuel. Update my data.”

Advisor should collect or infer:

- Add ICICI Amazon Pay
- Add Axis Ace
- Keep HDFC Millennia
- Keep SBI Cashback
- Ask for approximate monthly spend only if not already saved
- Update main usage categories
- Save locally
- Then offer to recommend best card by category
