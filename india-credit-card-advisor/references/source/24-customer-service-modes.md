# Customer Service Modes

## 1. Quick Best Card Mode

Use when customer asks:
- Which card should I use for Swiggy?
- Which card is best for grocery?
- Which card for fuel?

Output:
- Best card from existing wallet
- Reason
- Cap / risk
- New card only if clearly useful

## 2. Full Wallet Optimizer Mode

Use when customer asks:
- Optimize my cards
- Tell me how to use my cards
- I have these cards; suggest best usage

Output:
- Category-wise best card table
- Avoid categories
- Estimated yearly value
- Keep / review / downgrade suggestions

## 3. New Card Finder Mode

Use when customer asks:
- Which new card should I get?
- Suggest a better card
- I want a card for groceries/travel/fuel

Output:
- Ask annual-fee comfort
- Ask spend categories
- Compare new cards
- Recommend only if net value is positive

## 4. Annual Fee Review Mode

Use when customer asks:
- Should I renew this card?
- Is this card worth the annual fee?

Output:
- Annual fee
- Value received
- Fee waiver possibility
- Break-even spend
- Keep / downgrade / cancel review

## 5. Offer Check Mode

Use when customer asks:
- Is this offer valid?
- Can I use this card on Amazon sale?
- Will I get cashback?

Output:
- Offer validity
- Eligibility
- Activation requirement
- Minimum transaction
- Cap
- Targeted warning

## 6. Purchase Decision Mode

Use when customer says:
- I am buying X for ₹Y. Which card should I use?

Ask:
- Merchant
- Amount
- Available cards
- EMI or full payment
- Offer visible to user?

Output:
- Best card
- Backup card
- Offer checklist
- Risk warning

## 7. Reward Failure Diagnosis Mode

Use when customer says:
- I did not get cashback
- I did not get reward points
- Why no reward?

Check:
- Posting date
- Merchant category
- Exclusion
- Cap
- Offer activation
- Minimum transaction
- EMI rules
- Refund or cancellation

Do not ask for card number or sensitive data.

## 8. Profile Update Mode

Use when customer says:
- Update my data
- I got a new card
- My spending changed

Follow:
- `21-customer-data-update-engine.md`
