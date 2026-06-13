# Customer Recommendation Workflow

1. Read user request.
2. Search saved local profile if available.
3. Ask only missing safe inputs.
4. Validate latest card master data.
5. Refresh official data if stale.
6. Optimize existing cards.
7. Calculate category-wise benefit.
8. Suggest new card only if it improves net value.
9. Return response using `13-response-format.md`.
10. Save recommendation history only if user allows or local setting allows.
