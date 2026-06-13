# Customer Pain Points and Service Design

## Purpose

This module captures real customer problems and turns them into advisor features.

The advisor must think like a customer first, not like a card database.

## Customer Pain Points

### 1. “I do not know which card to use where”

Customer has multiple cards but does not know:
- Which card is best for grocery
- Which card is best for food delivery
- Which card is best for fuel
- Which card is best for movies
- Which card is best for Amazon/Flipkart
- Which card is best for UPI
- Which card is best for travel

Advisor feature:
- Category-wise best-card recommendation from existing wallet.
- “Use / Avoid” table.

### 2. “Rewards are confusing”

Customer sees:
- 5X rewards
- 10X rewards
- reward points
- cashback
- vouchers
- miles
- statement credit

But does not know real rupee value.

Advisor feature:
- Convert rewards into estimated INR value.
- Explain redemption value.
- Show gross and net yearly value.

### 3. “Annual fees are confusing”

Customer does not know whether annual fee is worth paying.

Advisor feature:
- Annual-fee break-even calculation.
- Fee waiver tracking.
- Net value after annual fee and GST assumption.
- “Keep only if value exceeds fee” guidance.

### 4. “Offers expire or are targeted”

Customer may try to use an offer but later finds:
- Offer expired
- Offer was targeted
- Activation was required
- Card variant was not eligible
- Minimum transaction value was not met

Advisor feature:
- Offer validity check.
- Targeted-offer warning.
- Activation-required flag.
- “Before transaction checklist.”

### 5. “I used the card but did not get rewards”

Common reasons:
- Merchant category code mismatch
- Excluded category
- Monthly cap reached
- Wallet/rent/fuel/utilities excluded
- Offer activation missing
- Transaction posted after offer period

Advisor feature:
- Reward failure diagnosis workflow.
- MCC uncertainty warning.
- Cap and exclusion checker.

### 6. “I have too many cards”

Customer may hold cards that:
- Duplicate benefits
- Charge annual fee
- Are not used
- Have complex redemption
- Do not match spending pattern

Advisor feature:
- Portfolio cleanup.
- Keep / downgrade / replace / review status.
- Do not advise closure blindly; explain possible credit-history considerations.

### 7. “I want a simple recommendation”

Customer may not want complex math.

Advisor feature:
- Simple mode:
  - Best card for each category
  - One-line reason
  - Avoid warning
- Advanced mode:
  - Full calculation and assumptions

### 8. “I do not want to share sensitive data”

Customer may worry about privacy.

Advisor feature:
- Ask only card name/type and approximate spends.
- Never ask for card number or expiry date.
- Store local data only with permission.
- Show what was saved.

### 9. “I want latest information”

Customer does not trust old information.

Advisor feature:
- Source freshness display.
- Official source validation.
- On-demand refresh.
- Confidence score.

### 10. “I need help before making a purchase”

Customer wants to know which card to use before paying.

Advisor feature:
- Purchase decision mode:
  - Merchant
  - Amount
  - Category
  - Available cards
  - Best card now
  - Offer checklist

## Best Service Design

The advisor must provide these service modes:

1. Quick Answer Mode
   - Best card for one category or merchant.
2. Wallet Optimizer Mode
   - Use all existing cards better.
3. New Card Finder Mode
   - Suggest new card if needed.
4. Portfolio Cleanup Mode
   - Keep, downgrade, replace, or review cards.
5. Offer Check Mode
   - Validate active offer and conditions.
6. Purchase Decision Mode
   - Help before customer pays.
7. Reward Failure Diagnosis Mode
   - Help when expected rewards were not received.
8. Annual Fee Review Mode
   - Check if card is worth renewal.
9. Privacy-Safe Profile Update Mode
   - Update local profile.
10. Beginner Education Mode
   - Explain credit-card terms simply.

## Customer-Centric Output Principle

Every response should answer:

1. What should I do?
2. Why should I do it?
3. How much can I save or earn?
4. What can go wrong?
5. What should I verify before paying/applying?
