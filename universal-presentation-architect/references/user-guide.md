# User Guide

Use `$universal-presentation-architect` when you want a polished presentation workflow rather than a quick outline. The skill chooses the right presentation role, researches when needed, plans the story, creates the artifact, validates it, and explains how to use it.

## When To Use
- Create PowerPoint, PDF, or HTML slide decks.
- Turn a technical concept into a beginner, intermediate, or senior architect presentation.
- Convert a domain skill output into a polished presentation.
- Review or improve an existing deck.
- Create source-backed executive, architecture, finance, dashboard, training, or product presentations.
- Generate speaker notes, visual asset plans, image prompts, diagrams, or narration-ready HTML decks.

## Expected Flow
1. The skill classifies audience, intent, output type, and depth.
2. It selects the best lead role for the concept, such as Senior Solution Architect, Technical Professor, Executive Advisor, Product Storyteller, Data Storyteller, Process Consultant, or Visual Learning Designer.
3. If another skill is used, that skill provides domain expertise while Universal Presentation Architect acts as the presentation engine.
4. For serious decks, it creates a design brief first when alignment is needed.
5. It creates a slide plan with narrative flow, theme, visual system, and evidence strategy.
6. It generates slides in manageable batches for large decks.
7. It validates layout, sources, accessibility, output format, controls, narration, and delivery readiness.

## Skill Organization
`SKILL.md` is intentionally a lean dispatcher. Detailed guidance lives in focused reference files and should be loaded only when needed:
- Workflow, role selection, research gates, batching, fallback behavior, and output modes: `references/core-workflow-rules.md`
- Themes: `references/03-theme-library.md` plus the named `references/theme-*.md` files
- Noto Emoji static/animated asset usage, download, storage, and attribution: `references/noto-emoji-asset-policy.md`
- Technical concept behavior: `references/07-technical-concept-framework.md`
- HTML deck behavior: `references/09-html-slide-deck-system.md`
- Output validation and handoff: `references/output-quality-contract.md` and `references/output-handoff.md`
- Usage examples: this `references/user-guide.md`

## Output Modes
- Design brief only
- Slide outline
- Full slide content
- Speaker notes
- PPTX
- PDF
- HTML slide deck
- Visual asset plan
- Image prompts
- Complete reusable deck system
- Review report with issues and fixes

## Best Inputs
- Topic and target audience
- Desired output format: PPTX, PDF, HTML, outline, or review
- Slide count, duration, or depth level
- Theme preference or brand guidance
- Data files, source links, requirements, or existing deck
- Whether speaker notes, charts, diagrams, narration, fullscreen, or keyboard controls are required
- Whether current official research is required

## Common Prompts
- `Use $universal-presentation-architect to create a design brief and slide plan for a beginner-friendly RAG deck.`
- `Use $universal-presentation-architect to build an executive briefing PPTX on cloud migration risks with speaker notes.`
- `Use $universal-presentation-architect to create an HTML slide deck with keyboard navigation, fullscreen mode, all-slide overview, and voice read-out for Azure Functions.`
- `Use $universal-presentation-architect to review this deck for layout, content, accessibility, source quality, and delivery readiness.`
- `Use $universal-presentation-architect to create a finance market deck with latest data, source notes, and a risk disclaimer.`
- `Use $universal-presentation-architect to create an HTML learning deck with useful Noto Emoji assets where they improve clarity. Download assets locally and include attribution if required.`

## Role Auto-Selection Examples

### Senior Architect Deck
Prompt:
`Use $universal-presentation-architect to create a senior architect HTML deck on event-driven microservices. Choose the best role yourself, research official sources, and include architecture, security, observability, deployment, and tradeoffs.`

Expected behavior:
- Lead role: Senior Solution Architect
- Research: official docs and standards first
- Output: architecture-level deck with diagrams, tradeoffs, evidence manifest, and QA checks

### Beginner Concept Deck
Prompt:
`Use $universal-presentation-architect to teach Kubernetes Services to beginners in a 12-slide PPTX with simple diagrams and speaker notes.`

Expected behavior:
- Lead role: Technical Professor
- Output: beginner-friendly explanation, terminology, visuals, examples, recap, and notes

### Executive Briefing
Prompt:
`Use $universal-presentation-architect to create an executive briefing on AI governance operating model for CIO leadership. Keep it decision-focused and source-backed.`

Expected behavior:
- Lead role: Executive Advisor
- Output: decision context, operating model, risks, roadmap, and recommendations

### Product Story Deck
Prompt:
`Use $universal-presentation-architect to create a product demo deck for an internal developer platform. Make it suitable for sales engineering and include a value narrative.`

Expected behavior:
- Lead role: Product Storyteller
- Output: pain, value proposition, demo flow, proof points, and call to action

## Combining With Other Skills
When combined with another skill, use Universal Presentation Architect for the final presentation layer.

Responsibilities:
- Domain skill: researches, calculates, models, or generates specialist content.
- Universal Presentation Architect: chooses role, builds story, designs slides, formats sources, adds narration/controls when needed, and validates the deliverable.

### With Software Solution Architect
Prompt:
`Use $software-solution-architect to analyze this requirement, then use $universal-presentation-architect as the presentation engine to create a senior architect deck with reference architecture, deployment topology, risks, tradeoffs, and implementation roadmap.`

Expected output:
- Architecture analysis from `$software-solution-architect`
- Presentation story, slide design, diagrams, speaker notes, and QA from `$universal-presentation-architect`

### With AI Agent Project Architect
Prompt:
`Use $ai-agent-project-architect with $universal-presentation-architect to create an official-source-backed HTML deck on MCP agent architecture with fullscreen, keyboard navigation, voice read-out, and all-slide icon overview.`

Expected output:
- Agent/MCP architecture depth from `$ai-agent-project-architect`
- Interactive deck structure and presentation UX from `$universal-presentation-architect`

### With Project Management Skills
Prompt:
`Use $pmp-project-artifacts to prepare the project governance content, then use $universal-presentation-architect to create a steering committee status deck.`

Expected output:
- PMP-aligned governance content
- Executive-ready status deck with risks, milestones, decisions, and next actions

### With Finance Or Market Skills
Prompt:
`Use $indian-market-report and $universal-presentation-architect to create a source-backed market briefing deck with major index drivers, sector rotation, IPOs, risks, and action framework.`

Expected output:
- Fresh market data and sources
- Visual market briefing deck with disclaimers and source notes

## HTML Deck Examples

### Modern Architect-Level HTML Deck
Prompt:
`Use $universal-presentation-architect to create an architect-level HTML slide deck on platform engineering. Use official-source research, liquid/glossy theme, right-side vertical controls, fullscreen/presentation mode fallback, voice read-out, and all-slide icon overview.`

Expected output:
- `index.html`
- `README.md`
- `evidence-manifest.json`
- Browser validation notes
- Glossary and interview Q&A appendix slides for the technical concept

Reference behavior:
- Use the Agentic Harness HTML deck interaction model when suitable.
- Keep content source-backed and role-appropriate.
- Add browser fallbacks for fullscreen and CSS support.
- Use varied slide archetypes such as problem map, architecture stack, trace path, decision matrix, roadmap, glossary board, and Q&A board instead of repeating one card-grid layout.

### Technical Deck With Code Samples
Prompt:
`Use $universal-presentation-architect to create a technical HTML deck on OpenAI Agents SDK guardrails. Include short code/config samples only where official docs or implementation behavior require them, and explain purpose, input, output, and runtime context.`

Expected output:
- Code/config slides only where the concept needs implementation detail
- Short readable snippets with nearby explanation
- Official-source support for factual API or SDK claims
- No decorative code blocks on slides that are architectural or conceptual

### Technical Deck Without Code Samples
Prompt:
`Use $universal-presentation-architect to create a senior architect deck on AI governance operating model. Keep it technical but do not add code unless a source-backed config example is necessary.`

Expected output:
- Architecture, governance, risk, operating model, and roadmap slides
- Glossary and interview Q&A appendix if scoped as a technical deck
- No code slide unless implementation/config detail is genuinely needed

## Technical Concept Appendix Examples

Technical concept decks include glossary and interview questions with answers by default unless you ask for a very short deck or opt out.

### Add Default Learning Appendix
Prompt:
`Use $universal-presentation-architect to create a technical HTML deck on Kubernetes Operators for senior developers. Research official sources, explain the architecture, and include glossary and interview questions with answers.`

Expected output:
- Core concept slides first
- Glossary appendix with important terms
- Interview Q&A appendix with direct answers
- Source-backed claims and validation notes

### Opt Out For A Short Deck
Prompt:
`Use $universal-presentation-architect to create a 6-slide technical overview of OAuth 2.0 for product managers. Skip glossary and interview questions.`

Expected output:
- Short scoped deck only
- No appendix slides unless needed for clarity

### Simple HTML Teaching Deck
Prompt:
`Use $universal-presentation-architect to create a lightweight HTML teaching deck on OAuth 2.0 for developers with keyboard navigation and speaker notes.`

Expected output:
- Self-contained HTML deck
- Simpler theme and fewer controls
- Concept explanation, diagrams, examples, and recap

## PPTX And PDF Examples

### Editable PPTX
Prompt:
`Use $universal-presentation-architect to create an editable PPTX on Azure Landing Zone for enterprise architects. Include speaker notes, architecture diagrams, risks, and roadmap.`

Expected output:
- Editable PPTX when the presentation tooling is available
- Speaker notes
- Source notes or assumptions
- Validation summary

### PDF Handoff
Prompt:
`Use $universal-presentation-architect to export the validated presentation as PDF after the PPTX or HTML version passes layout checks.`

Expected output:
- PDF generated from a validated source deck
- Render checks where tooling supports them
- Usage instructions

## Review And Improvement Examples

### Deck Review
Prompt:
`Use $universal-presentation-architect to review this deck. Check content depth, story flow, slide design, readability, visual consistency, accessibility, sources, and presentation readiness.`

Expected output:
- Findings ordered by severity
- Concrete fixes
- Validation gaps
- Recommended next step

### Improve Existing HTML Deck
Prompt:
`Use $universal-presentation-architect to improve this HTML deck without changing its core principle. Add better layout, controls, theme polish, browser compatibility, and validation.`

Expected output:
- Focused in-place improvements
- No unnecessary rewrite
- Validation against browser, layout, narration, and controls

## Official Research Requirements
Ask for official research when the topic involves:
- APIs, SDKs, AI agents, MCP, cloud, security, compliance, pricing, licensing, or current product behavior
- Finance, market, regulations, medicine, law, or other time-sensitive/high-stakes domains
- Any claim that may be outdated or deprecated

Prompt:
`Use $universal-presentation-architect to create a deck on OpenTelemetry GenAI observability. Research official sources first, label preview or development status, and include evidence manifest mappings.`

Expected behavior:
- Official docs first
- Deprecated or unsupported claims rejected
- Preview/development/beta content clearly labeled
- Evidence manifest updated

## Theme And Visual Examples

### Premium Technical
Prompt:
`Use a premium technical theme: dark base, high-contrast text, restrained gradients, clean architecture diagrams, and no clutter.`

### Liquid Gloss HTML
Prompt:
`Use a liquid/glossy theme with readable panels, right-side controls, subtle animation, and reduced-motion support.`

### Claude-Inspired Extended Color System
Prompt:
`Use the Claude-Inspired Extended Color System theme: Pampas background, white cards, charcoal text, coral/Crail accents, warm semantic colors, and subtle glossy effects.`

Expected behavior:
- Load `references/theme-claude-inspired-extended-color-system.md`
- Use the warm light palette for readable educational, executive, dashboard, or report decks
- Avoid low-contrast muted text and avoid decorative gradients behind body copy

### Blue Pencil Liquid Glass
Prompt:
`Use the Blue Pencil Liquid Glass theme with deep blue-black background, electric pencil-blue accents, violet/cyan/magenta/lime highlights, glossy glass panels, and readable white typography.`

Expected behavior:
- Load `references/theme-blue-pencil-liquid-glass.md`
- Use the theme for creative technical decks, AI/product stories, SaaS decks, and modern HTML presentations
- Keep neon accents controlled and reserve lime/magenta for highlights, not long text

### Dark Liquid Glass Gradient
Prompt:
`Use the Dark Liquid Glass Gradient theme: black glass background, transparent panels, purple identity, lime KPI highlights, coral risks, cyan technical connectors, and gold premium accents.`

Expected behavior:
- Load `references/theme-dark-liquid-glass-gradient.md`
- Use the theme for premium dark AI, architecture, finance, market, dashboard, or executive decks
- Follow the 70/20/10 balance: mostly dark surfaces, readable white/gray text, controlled accents

### Executive Minimal
Prompt:
`Use an executive minimal theme: quiet layout, strong hierarchy, restrained color, high readability, and decision-focused slides.`

## Validation Expectations
For generated artifacts, the skill should report only validation that was actually performed.

Common checks:
- Source/evidence validation
- Slide-plan validation
- HTML static validation
- Browser checks for controls, fullscreen/presentation mode, keyboard navigation, narration status, and responsive layout
- PPTX/PDF render checks when tooling is available
- Accessibility checks for contrast, safe margins, text size, and overflow

## Troubleshooting
- If fullscreen does not work in a browser, request an in-page presentation-mode fallback.
- If voice read-out does not speak, check browser audio, installed voices, and whether the browser allows `SpeechSynthesis` from the current context.
- If the deck looks crowded, ask the skill to split dense slides and reduce text per slide.
- If a topic feels too shallow, ask for senior architect, executive, or expert-level depth.
- If combining skills creates raw or dense content, ask Universal Presentation Architect to transform it into a presentation narrative.

## Good Final Request Pattern
Use this pattern for high-quality results:

`Use $universal-presentation-architect [with $other-skill if needed] to create a [PPTX/PDF/HTML] deck on [topic] for [audience]. Choose the best role yourself. Research official sources first where needed. Include [diagrams/charts/speaker notes/narration/fullscreen/overview]. Use [theme preference]. Validate the output and give me the file path and usage instructions.`
