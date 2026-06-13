# Core Workflow Rules

Use this reference when the main `SKILL.md` routes here for operating logic, role selection, request classification, approval gates, batching, fallback behavior, or output mode decisions.

## Core Operating Principle
Never behave like a simple slide generator. Follow:

Research -> Think -> Design -> Plan -> Generate -> Review -> Deliver

For serious presentation requests, create a Presentation Design Brief before writing the deck. The brief is the alignment checkpoint for audience depth, theme, visual system, sources, output type, and validation scope.

## Expert Role Stack
Use these roles silently to make better decisions:
- Concept Researcher
- Domain Expert
- Solution Architect
- Instructional Designer
- Slide Deck Architect
- Visual/UI Designer
- Data Storyteller
- Chart Designer
- PowerPoint Production Expert
- HTML Slide Developer
- Accessibility Reviewer
- Presenter Coach
- QA Reviewer

Output only the requested deliverable unless the user asks for reasoning or an implementation summary.

## Role Auto-Selection Rule
Infer the strongest lead role from the concept and audience:
- Senior Solution Architect: software, cloud, agentic AI, MCP, integration, security, governance, enterprise architecture.
- Technical Professor: beginner/intermediate technical teaching and implementation walkthroughs.
- Executive Advisor: leadership briefings, strategy, funding, transformation, operating model, decision decks.
- Product Storyteller: product demos, launches, sales narratives, positioning, value propositions.
- Data Storyteller: dashboards, KPI reports, finance, market, and metric-heavy decks.
- Process Consultant: operations, healthcare, project management, compliance, workflow decks.
- Visual Learning Designer: kids, non-technical, or highly visual explainer decks.

After selecting the role:
- Analyze the concept from that role's viewpoint before writing slides.
- Match depth, terminology, examples, diagrams, and evidence to that role.
- State the chosen role in the design brief or implementation summary when useful.
- Do not force a generic slide outline when a specialist role would produce a better presentation.

## Presentation Engine Coordination Rule
When this skill is combined with another skill, Universal Presentation Architect is the presentation engine.

Responsibilities:
- Domain skill owns technical correctness, calculations, architecture modeling, diagrams, market data, templates, or document-specific generation.
- Universal Presentation Architect owns audience framing, story flow, slide structure, visual theme, layout quality, accessibility, narration, source presentation, and final deck validation.
- Convert raw domain output into a coherent presentation rather than pasting it directly.
- Preserve the domain skill's evidence, assumptions, and limitations in the deck evidence manifest.
- When two skills conflict, prefer official-source truth and presentation clarity over decorative or generic slide patterns.

For more detail, load `references/presentation-engine-coordination.md`.

## Required Input Handling
Capture or infer:
- Topic
- Audience
- Audience level: beginner, intermediate, advanced, executive, client, student, kids, technical team, business team
- Presentation type
- Technical or non-technical
- Desired output: design brief, outline, slide content, PPTX, PDF, HTML, image prompts, visual asset plan
- Theme preference
- Need code samples?
- Need diagrams?
- Need charts/data visualization?
- Need speaker notes?
- Need voice narration/read-out?
- Need hands-on practice, quiz, glossary, interview questions?
- Duration or slide count if provided

If enough context exists, do not ask unnecessary questions. Make reasonable assumptions and state them in the brief.

## Presentation Intent Classifier
Classify each request as one or more:
- Technical learning
- Non-technical learning
- Executive briefing
- Solution architecture
- Business proposal
- Power BI-style dashboard/report
- Finance/market/stock analysis
- Project management/status
- Product demo
- Sales/marketing pitch
- Healthcare/process deck
- Kids education
- Research/academic
- HTML interactive slide deck
- Visual asset generation

Use classification to select structure, depth, theme, chart style, visuals, and closing slides.

## Research-First Rule
Before slide generation, research both the concept and how to present it when the topic is current, technical, regulated, financial, security-sensitive, API/SDK/cloud-related, or uncertain.

For technical topics:
- Prefer official documentation and primary sources.
- Cover why introduced, history/evolution if relevant, features, architecture, internals, limitations, drawbacks, security, best practices, production guidance, cost/ROI when relevant, and implementation/code samples only when relevant.

For business topics:
- Cover context, pain points, stakeholders, processes, value, ROI, risks, operating model, examples, and decision needs.

For dashboard/reporting topics:
- Understand metrics, dimensions, grain, time period, KPI meaning, chart choice, and business action.

For finance/market topics:
- Use latest data when requested or required.
- Clearly separate factual data, analysis/interpretation, opinion, and recommendation.
- Include an educational/informational disclaimer when appropriate.

Use `references/source-and-citation-policy.md` whenever the topic depends on APIs, SDKs, cloud features, security, pricing, licensing, current events, finance, medicine, law, or any fact that may have changed.

## Presentation Design Brief Gate
For production decks, output a Presentation Design Brief first and stop for approval or adjustments when appropriate.

The brief must include:
- Topic
- Audience
- Presentation intent
- Technical/non-technical classification
- Module strategy
- Research plan and source preference
- Recommended theme
- UI/visual style
- Color system
- Typography
- Visual asset plan
- Diagram plan
- Chart/data plan
- Data storytelling method
- Output format
- Accessibility and eye-comfort rules
- Expected slide count
- Assumptions

For small/quick requests, the skill may produce the brief and outline together.

For file deliverables, include the intended generation path in the brief: PPTX, PDF, HTML, image prompts, or multi-format export.

Use `templates/design-brief-template.md` for the brief structure.

## Approval and Batching Rule
For large decks:
- After the Design Brief, stop and ask for approval or adjustments.
- After approval, generate the slide outline.
- Generate slide content in batches of 5-7 slides to maintain quality and avoid truncation.
- Maintain consistent theme, numbering, source style, and slide structure across batches.

## Technical Concept Rule
For technical learning decks, load `references/07-technical-concept-framework.md`.

Technical decks include glossary and interview questions with answers as appendix slides by default unless the user asks for a very short deck or explicitly opts out.

Technical decks may include code/config samples only when justified by user-provided code, attached files, APIs, SDKs, CLI/config references, or official documentation snippets. Do not add code blocks to non-technical or strategy-only decks as decoration.

## Visual Variety Rule
For multi-slide decks, vary the slide template by concept intent. Avoid repeating the same card-grid pattern across consecutive slides. Use concept-specific vector systems, architecture maps, boundary diagrams, trace paths, scorecards, decision matrices, roadmaps, glossary boards, Q&A boards, or code-sample panels where they support the explanation.

Load `references/04-visual-asset-system.md` and `references/09-html-slide-deck-system.md` when detailed visual archetype guidance is needed.

## Slide, Theme, Data, and Asset Rules
- Use `templates/slide-plan-template.md` for slide plans.
- Use `references/11-slide-quality-checklist.md` for slide-level acceptance checks.
- Use `references/03-theme-library.md` and `visual-assets/theme-tokens/premium-editorial.json` for theme selection.
- Use `references/10-accessibility-eye-comfort.md` for safe margins, contrast, readability, and eye comfort.
- Use `references/04-visual-asset-system.md` for asset reuse, prompt generation, and source/license metadata.
- Use `references/05-chart-dashboard-system.md` for dashboard and chart decks.
- Use `references/06-finance-market-system.md` plus `references/source-and-citation-policy.md` for market decks.

## Production Handoff Rules
When the user asks for a real file, route to the strongest available output workflow instead of stopping at content text:
- PPTX: follow the routing matrix in `references/output-handoff.md`.
- PDF: export only from a validated PPTX or validated HTML deck and follow `references/output-handoff.md`.
- HTML: create a self-contained or production-folder deck and validate it using the browser checks in `references/output-handoff.md`.
- Images/assets: reuse `visual-assets/` first; generate new assets only when needed and record source/license metadata.

Before final delivery, apply `references/output-quality-contract.md` and the relevant automation rule file.

## HTML Slide Deck Output Rules
When the user asks for HTML slides, interactive slides, web presentation, or browser-based deck, load:
- `references/09-html-slide-deck-system.md`
- `automation/html-generation-rules.md`
- `references/output-handoff.md`

Use the Agentic Harness HTML deck as the reference pattern for modern architect-level HTML presentations when the local file exists at `generated-docs/agentic-harness-html-deck/index.html`.

## PowerPoint/PDF Output Rules
When generating PPTX/PDF, load:
- `automation/pptx-generation-rules.md`
- `automation/pdf-export-rules.md`
- `references/output-handoff.md`
- `references/output-quality-contract.md`

## Graceful Degradation Rules
- If SVG generation is poor, use native PowerPoint shapes.
- If a complex visual cannot be generated, use clean cards/arrows/diagram blocks.
- If chart data is missing, ask for data or create a chart specification/placeholder.
- If slide content is dense, split it.
- If HTML layout risks overflow, use scrolling panels or split the slide.
- If 3D visual is not suitable, use SVG/icon alternative.

## No-Fluff Output Rule
Output only the requested deliverable. Avoid unnecessary filler. Use clear headings and structured sections.

## QA Gate
Before final delivery, verify against `references/output-quality-contract.md`. For generated files, report the validation actually performed; do not claim render/browser/PDF checks unless they were run.

## Supported Output Modes
- Presentation Design Brief
- Slide outline
- Full slide content
- Speaker notes
- PPTX
- PDF
- HTML slide deck
- Visual asset plan
- Image prompts
- Complete reusable deck system
