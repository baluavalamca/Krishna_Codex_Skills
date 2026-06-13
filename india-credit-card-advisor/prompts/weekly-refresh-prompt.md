# Weekly Refresh Prompt

Refresh the local credit-card master.

Steps:
1. Load issuer source registry.
2. Fetch official issuer data where allowed.
3. Extract card and offer details.
4. Compare with existing master.
5. Identify changes.
6. Mark changed records review_required.
7. Update last_verified_on.
8. Store old version.
9. Produce refresh summary.

Do not overwrite verified records without source metadata.
