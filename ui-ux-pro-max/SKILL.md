---
name: ui-ux-pro-max
description: Use when designing, implementing, improving, or reviewing web or mobile UI, including pages, components, design systems, dashboards, landing pages, accessibility, responsive behavior, interaction states, typography, color, charts, or stack-specific UI guidance.
---

# UI UX Pro Max

## Operating Rule

Use the existing product, design system, and codebase constraints first. Use the bundled UI/UX search corpus to sharpen choices and checks, not to overwrite an established brand or framework pattern without a reason.

## Workflow

1. Inspect the target before proposing UI changes.
   - Read nearby components, tokens, layout primitives, and prior screens.
   - Identify product type, audience, primary workflow, target platform, and stack.
   - State assumptions when the user leaves design constraints open.

2. Generate a design direction for new surfaces or material redesigns.
   - Run `scripts/search.py "<product audience tone>" --design-system` from this skill folder.
   - Add `-p "<Project Name>"` when a named deliverable benefits from labeled output.
   - Use `-f markdown` when the recommendation will be written into docs or implementation notes.
   - If the project already has a design system, compare recommendations against it and keep the project system authoritative.

3. Query details only for the decision at hand.
   - Use `--domain style`, `color`, `typography`, `landing`, `chart`, `ux`, `web`, `react`, or `prompt`.
   - Use `--stack <stack>` for framework implementation guidance.
   - Read [references/search-reference.md](references/search-reference.md) when choosing domains, stacks, persistence, or command variants.

4. Implement with the target codebase patterns.
   - Reuse existing components, icons, typography scale, spacing scale, and responsive primitives.
   - Keep information hierarchy and interaction states explicit: loading, empty, error, focus, hover, pressed, selected, disabled, and reduced-motion behavior when relevant.
   - For code work, validate layout at the relevant viewport sizes and keep accessibility checks in scope.

5. Review before delivery.
   - Check contrast, labels and names for icon-only controls, keyboard reachability, touch target size, focus visibility, overflow, responsive behavior, safe spacing, and chart readability.
   - Use `--domain ux` or a stack query when the review exposes an uncertain pattern.
   - Report concrete issues and tests performed rather than generic design advice.

## Fast Paths

| Task | Start With |
| --- | --- |
| New page, landing page, dashboard, or app shell | `--design-system` |
| Component redesign | Inspect local component patterns, then query `style` and `ux` |
| Palette or typography choice | `color` or `typography` |
| UX and accessibility review | `ux`, then inspect rendered behavior |
| Data visualization | `chart`, then stack guidance |
| React or platform implementation question | `--stack <stack>` or `react` / `web` domain |

## Command Pattern

Run the search script with a Python 3 interpreter:

```powershell
python .\scripts\search.py "fintech analytics dense trustworthy" --design-system -p "Risk Console" -f markdown
python .\scripts\search.py "keyboard focus modal form errors" --domain ux
python .\scripts\search.py "virtualized data table loading" --stack react
```

When invoking the script from outside this skill folder, pass the absolute path to `scripts/search.py`. The script resolves its bundled CSV corpus relative to its own files.

## Bundled Resources

- `scripts/search.py`: CLI entrypoint for design-system generation and targeted searches.
- `scripts/core.py`, `scripts/design_system.py`: Search and recommendation engine.
- `data/`: Vendored UI/UX CSV corpus, stack guidance, and reasoning rules from UI UX Pro Max.
- `references/search-reference.md`: Domains, stacks, command variants, and usage notes.
- `LICENSE`: Upstream MIT license for the vendored UI UX Pro Max resources.
