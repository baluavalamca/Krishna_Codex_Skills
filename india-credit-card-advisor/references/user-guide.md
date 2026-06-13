# User Guide

This guide shows how to use `$india-credit-card-advisor` for Indian credit-card advice, wallet optimization, offer checks, annual-fee reviews, and safe local profile updates.

## What To Provide

Safe inputs:

- card names or card types, such as "HDFC Millennia", "SBI Cashback", or "fuel card"
- issuer name, if known
- approximate monthly spend by category
- annual-fee comfort
- preferred benefit style: cashback, rewards, travel, fuel, movies, UPI, lounge, or simple redemption
- whether you usually pay the full bill every month

Do not provide:

- card number
- expiry date
- CVV/CVC
- OTP
- PIN or UPI PIN
- bank login
- full PAN
- Aadhaar
- unredacted card statements

## How The Skill Works

1. Detects intent and service mode.
2. Reads only needed safe local profile/card-master files.
3. Checks whether card or offer data is stale, missing, unofficial, or low confidence.
4. Verifies material facts from official issuer pages, MITC, fees, reward terms, offer terms, issuer PDFs, or RBI sources.
5. Calculates estimated gross and net annual value after fees, caps, exclusions, offer uncertainty, and redemption value assumptions.
6. Optimizes existing cards first.
7. Suggests new cards only when the expected net value and simplicity justify adding another card.
8. Shows assumptions, source status, and confidence.

## Example 1: Optimize Existing Cards

Prompt:

```text
Use $india-credit-card-advisor. I have HDFC Millennia, SBI Cashback, ICICI Amazon Pay, and Axis Ace. My monthly spend is grocery 12000, food delivery 6000, Amazon 10000, fuel 5000, utilities 8000, movies 2000. I prefer cashback and my annual-fee comfort is 1000. Tell me which card to use for each category.
```

Expected output:

- category-wise best existing card table
- categories to avoid on each card
- caps, MCC, activation, and exclusion risks
- net annual value estimate
- confidence score and source status
- no new-card suggestion unless it clearly improves value

## Example 2: Find A New Card

Prompt:

```text
Use $india-credit-card-advisor. I want a new Indian credit card mainly for groceries and online shopping. Monthly grocery spend is 15000 and online shopping is 12000. I prefer simple cashback and do not want annual fee above 1000.
```

Expected behavior:

- asks for missing blockers only, such as whether you already hold any relevant card
- verifies current issuer terms from official sources before ranking cards
- deducts annual fee and GST from estimated value
- avoids recommending complex reward cards when simple cashback is preferred
- clearly states if no new card is worth adding

## Example 3: Quick Purchase Decision

Prompt:

```text
Use $india-credit-card-advisor. I am buying a phone for 45000 on Amazon. I have SBI Cashback, ICICI Amazon Pay, and HDFC Millennia. Which card should I use?
```

Expected output:

- best card and backup card
- whether offer activation, minimum transaction value, EMI rules, or category exclusions matter
- cap and expected benefit range
- warning that final reward depends on issuer terms, merchant category, and offer visibility

## Example 4: Annual Fee Review

Prompt:

```text
Use $india-credit-card-advisor. Should I renew my Axis Ace card? Annual fee is around 500 plus GST. I spend about 8000 per month on utilities and 5000 on food delivery.
```

Expected output:

- break-even analysis
- fee waiver possibility if official terms confirm it
- value already received versus renewal cost
- keep, downgrade, or cancel review
- confidence and assumptions

## Example 5: Offer Validity Check

Prompt:

```text
Use $india-credit-card-advisor. There is an online sale offer for 10% instant discount on an SBI credit card. I want to buy a laptop for 70000. How do I check if I will get the discount?
```

Expected output:

- checklist for offer page, eligible card variant, minimum value, maximum discount cap, EMI/full-payment rules, activation, and exclusions
- targeted-offer warning
- advice to verify the current official offer terms before purchase

## Example 6: Reward Failure Diagnosis

Prompt:

```text
Use $india-credit-card-advisor. I did not get cashback on my grocery transaction. What could be the reason?
```

Expected output:

- checks posting date, merchant category code, excluded merchant/category, cap, refund/cancellation, EMI treatment, minimum value, and offer activation
- asks for safe details only, such as merchant name, amount, date, card name, and offer text
- does not ask for card number or statement screenshots with sensitive data

## Example 7: Update My Local Data

Prompt:

```text
Use $india-credit-card-advisor. Update my data. I now have HDFC Millennia, SBI Cashback, and ICICI Amazon Pay. My monthly spend is grocery 10000, Amazon 12000, fuel 4000. I prefer cashback and annual fee under 1000.
```

Expected behavior:

- treats "Update my data" as consent to save safe fields only
- refuses or redacts any sensitive data if present
- updates card wallet, spend profile, benefit preference, annual-fee comfort, and recommendation history as applicable
- confirms exactly what safe data was saved

## Example 8: Show Or Delete Saved Data

Prompt:

```text
Use $india-credit-card-advisor. Show my saved credit-card profile.
```

Expected output:

- saved safe profile fields only
- card names/types, spend categories, preferences, and history summary
- no sensitive fields

Prompt:

```text
Use $india-credit-card-advisor. Delete my saved credit-card data.
```

Expected behavior:

- resets local user profile, wallet, spend profile, preference log, feedback log, and recommendation history templates
- preserves the skill instructions, schemas, issuer registry, and card-master structure
- confirms what was cleared

## Example 9: Refresh Master Data

Prompt:

```text
Use $india-credit-card-advisor. Refresh official data for SBI Cashback and HDFC Millennia, then compare them for online shopping and groceries.
```

Expected behavior:

- checks issuer registry and official issuer sources
- updates local card records only with source URL, extracted date, last verified date, effective date where available, confidence score, and review status
- marks conflicts or unclear extraction as `review_required`
- avoids high-confidence advice until official data is clear

## Output Checklist

A full recommendation should include:

- understanding of the request
- saved local profile used: yes/no
- official source status and freshness
- existing-card optimization
- new-card suggestion only when useful
- gross and net estimated annual value
- assumptions
- caps, exclusions, MCC, activation, targeted-offer, and fee risks
- confidence score
- responsible-credit note when relevant

## Common Phrases

Use these direct prompts:

- `Use $india-credit-card-advisor. Optimize my existing cards.`
- `Use $india-credit-card-advisor. Which card should I use for this purchase?`
- `Use $india-credit-card-advisor. Suggest a new card only if it beats my current wallet.`
- `Use $india-credit-card-advisor. Check whether this offer is really valid.`
- `Use $india-credit-card-advisor. Update my data with these safe details.`
- `Use $india-credit-card-advisor. Delete my saved credit-card profile.`
