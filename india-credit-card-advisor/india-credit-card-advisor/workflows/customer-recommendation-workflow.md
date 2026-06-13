# Customer Recommendation Workflow

1. Read user request.
2. Load `data/runtime-config.json` and read runtime user profile/wallet/spend files if available; use bundled `data/templates/*` only as defaults.
3. Run sensitive-data redaction before saving or quoting user-provided details.
4. If runtime profile consent is true, save safe new user facts automatically; otherwise ask for consent before saving.
5. Ask only missing safe inputs.
6. Validate latest card master data.
7. Refresh official card data if stale, missing, conflicting, or material.
8. Refresh offer data if older than 3 days or if the question depends on current merchant/bank offers.
9. Optimize existing cards first.
10. Calculate category-wise benefit across reward points, cashback, instant discounts, food/dining, grocery, electronics/mobile, fuel, travel, lounge, vouchers, and EMI/no-cost EMI implications.
11. Suggest a new card only if it improves net value, simplicity, and user preferences.
12. Return response using `13-response-format.md`.
13. Save recommendation history only if user allows or runtime local setting allows.
