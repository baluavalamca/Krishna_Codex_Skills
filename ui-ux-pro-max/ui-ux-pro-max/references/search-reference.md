# UI UX Pro Max Search Reference

Use this file when the task needs a command variant beyond the common `--design-system`, `--domain`, and `--stack` paths in `SKILL.md`.

## Design System

Start broad UI work with a product-aware query:

```powershell
python .\scripts\search.py "beauty spa wellness premium calm" --design-system -p "Serenity Spa"
python .\scripts\search.py "b2b operations dashboard dense fast scanning" --design-system -p "Ops Console" -f markdown
```

Use multi-dimensional queries. Product, audience, density, tone, and platform hints are more useful than a single style word.

## Targeted Search

```powershell
python .\scripts\search.py "<query>" --domain <domain> -n 5
python .\scripts\search.py "<query>" --stack <stack> -n 5
python .\scripts\search.py "<query>" --domain <domain> --json
```

### Domains

| Domain | Use For |
| --- | --- |
| `product` | Product categories and design reasoning |
| `style` | Visual styles, effects, and fit |
| `color` | Palette selection |
| `typography` | Font pairings and type mood |
| `google-fonts` | Font source details |
| `landing` | Landing-page structure and CTA patterns |
| `chart` | Chart selection and dashboard visualization |
| `ux` | Accessibility, interaction, feedback, layout, motion |
| `web` | App-interface and platform guidance |
| `react` | React and Next.js UI performance guidance |
| `prompt` | Style keywords and AI prompt fragments |

### Stacks

Available stack values are `react`, `nextjs`, `vue`, `svelte`, `astro`, `swiftui`, `react-native`, `flutter`, `nuxtjs`, `nuxt-ui`, `html-tailwind`, `shadcn`, `jetpack-compose`, `threejs`, `angular`, and `laravel`.

## Persisted Design Notes

Use persistence only when the project needs reusable design-system notes in its own workspace:

```powershell
python .\scripts\search.py "fintech portfolio risk responsive" --design-system --persist -p "Risk Console" -o "C:\path\to\project"
python .\scripts\search.py "fintech portfolio risk responsive" --design-system --persist -p "Risk Console" --page "positions" -o "C:\path\to\project"
```

This writes a project-level `design-system/<project-slug>/MASTER.md` and optional page overrides. Read page overrides before the master file when both exist.

## Result Handling

1. Treat search output as guidance and evidence for choices, not as a replacement for product requirements.
2. Keep project tokens, brand rules, accessibility requirements, and existing component contracts authoritative.
3. For UI reviews, turn results into file- or screen-specific findings and validation steps.
