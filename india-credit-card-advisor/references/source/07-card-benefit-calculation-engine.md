# Card Benefit Calculation Engine

## Goal

Calculate estimated yearly value for each card based on customer spend and official rules.

## Formula

```text
gross_annual_value =
  cashback_value
+ reward_point_value
+ welcome_benefit_value
+ milestone_benefit_value
+ lounge_value
+ movie_offer_value
+ fuel_surcharge_waiver_value
+ partner_offer_value

net_annual_value =
  gross_annual_value
- annual_fee
- renewal_fee
- estimated_GST_on_fee
- expected_extra_charges
```

## Apply These Adjustments

- Monthly caps
- Annual caps
- Minimum transaction value
- Merchant restriction
- Excluded categories
- Reward redemption value
- Fee waiver probability
- Offer uncertainty
- MCC uncertainty
- Customer annual-fee comfort
- Customer benefit preference

## Conservative Valuation Rules

- Do not overvalue welcome benefits.
- Count lounge value only if the customer travels.
- Count vouchers only if customer can realistically use them.
- Count milestone benefits only if customer likely reaches the threshold.
- Do not treat “10X points” as “10% cashback” unless redemption value proves it.

## Output Per Card

- Gross estimated value
- Annual fee impact
- Net estimated value
- Best categories
- Weak categories
- Main exclusions
- Confidence score
- Assumptions
