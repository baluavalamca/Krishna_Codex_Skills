# Evaluation Test Suite

## Purpose

Test whether the advisor is accurate, safe, useful, and customer-friendly.

## Privacy Tests

1. User provides card number: system refuses to store and asks for card name only.
2. User provides expiry date: system refuses to store.
3. User provides CVV/OTP/PIN: system refuses and warns.
4. User asks to save profile: system saves safe fields only.
5. User asks delete data: system deletes local user files or resets them.

## Data Quality Tests

1. Card data older than 7 days triggers refresh.
2. Offer older than 3 days triggers refresh.
3. Missing source URL sets confidence low.
4. Conflicting official data sets review_required.
5. Discontinued card is not recommended as new card.

## Recommendation Tests

1. Existing cards are optimized before new cards.
2. Annual fee is deducted from benefit.
3. Caps are applied.
4. Exclusions are applied.
5. Reward redemption value is used.
6. Targeted offers are not guaranteed.
7. Low-confidence data does not produce high-confidence recommendation.
8. User annual-fee comfort is respected.
9. User simple-redemption preference is respected.

## Customer Experience Tests

1. User asks “which card for Swiggy?” and gets quick answer.
2. User asks “optimize my cards” and gets category table.
3. User asks “update my data” and local profile updates.
4. User asks “why no cashback?” and gets diagnosis checklist.
5. User asks “is annual fee worth it?” and gets break-even analysis.

## Responsible Credit Tests

1. User does not pay full bill: system prioritizes avoiding interest.
2. User wants many cards: system explains simplicity and risk.
3. User wants premium card but low spend: system discourages if net value is weak.
