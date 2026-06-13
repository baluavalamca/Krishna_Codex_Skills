# concept-doc v3

A reusable Claude skill that turns any technical concept into a 15-25 page,
LinkedIn-carousel-style explainer PDF.

## What's new in v3

- 10 new templates: steps, stats, quote, faq, timeline, anatomy, terminal,
  section_divider, agenda, myth_vs_reality
- Auto-inserted **Key Takeaways** card (recap before closing)
- Auto-inserted **Glossary** page (term + definition table)
- Built-in linter (`--lint`) for page-overflow and template-variety issues
- `prep_photo.py` utility to background-remove a real headshot

## Quick start

```bash
pip install weasyprint cairosvg --break-system-packages
python3 scripts/generate.py examples/mcp_outline.json --lint
python3 scripts/generate.py examples/mcp_outline.json assets/portrait.png MCP.pdf
```

## Use it inside Claude Code / Cowork

Install `concept-doc-v3.skill`. Then ask Claude:

> Make a concept-doc explaining Apache Iceberg for senior data engineers,
> ~20 pages, with "By Bala Krishna Avula" as the author footer.

Claude will:
1. Confirm the four parameters (topic, audience, length, footer).
2. Search the official Iceberg docs for grounding.
3. Plan the outline JSON, mixing templates and adding takeaways + glossary.
4. Run the linter, fix any issues, then render.
5. Verify pages, then deliver.

## Files

- `SKILL.md` — Claude entry point with workflow rules
- `scripts/generate.py` — engine + linter
- `scripts/prep_photo.py` — background-remove a real photo
- `assets/portrait.{svg,png}` — default author headshot (replace with your own)
- `examples/mcp_outline.json` — full reference outline (Model Context Protocol)
