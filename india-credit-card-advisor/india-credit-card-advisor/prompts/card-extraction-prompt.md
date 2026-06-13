# Card Extraction Prompt

Convert official credit-card information into structured JSON.

## Input

Official card page text, MITC text, fees page text, reward terms, or offer terms.

## Output

Return JSON matching `schemas/credit-card.schema.json`.

## Rules

- Use null when unknown.
- Do not guess fees.
- Do not treat marketing claims as confirmed terms unless supported by official terms.
- Capture caps and exclusions.
- Capture source URL and extracted date.
- Set confidence score.
- Mark review_required when information conflicts.
