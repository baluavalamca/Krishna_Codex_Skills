---
name: adr-report-generator
description: Create evidence-backed Architecture Decision Records (ADRs) and ADR reports. Use when Codex is asked to explain, create, validate, review, or export an ADR, architecture decision record, architecture decision report, technical decision log, trade-off analysis, Lite ADR, Full ADR, or ADR deliverable in Markdown, Word/DOCX, PowerPoint/PPTX, or PDF. Applies to cloud, AI, security, compliance, integration, data, infrastructure, and application architecture decisions.
---

# ADR Report Generator

Create research-backed ADRs with a tiered Lite/Full structure and export-ready deliverables.

## Core Workflow

1. Clarify the decision scope.
   - Identify the system, decision, stakeholders, timeline, constraints, and expected output formats.
   - If user documents are provided, read them before drafting.
   - If no documents are provided, state assumptions and open questions instead of inventing project facts.

2. Select the ADR tier.
   - Use **Lite ADR** for low-risk application or component decisions limited to one team or one bounded system area.
   - Use **Full ADR** for cross-team, cloud infrastructure, security-sensitive, compliance-sensitive, high-cost, production-critical, data, AI, or platform decisions.
   - Escalate from Lite to Full when blast radius, cost, compliance, security, migration risk, or operational burden is material.

3. Run the research gate before recommending.
   - For modern, cloud, AI, security, compliance, pricing-sensitive, standards-based, or fast-changing technologies, research official or primary documentation before drafting the final ADR.
   - Prefer vendor docs, standards bodies, architecture centers, service limits, reliability docs, security docs, pricing docs, API references, release notes, and lifecycle/deprecation pages.
   - Use user-provided documents as project-specific evidence: architecture diagrams, requirements, policies, logs, incidents, cost estimates, previous ADRs, migration plans, and internal standards.
   - Separate verified facts from assumptions.
   - Record evidence in `Evidence Reviewed`, split into official documentation and user-provided sources when both exist.

4. Compare realistic options.
   - Include the user's preferred option plus credible alternatives.
   - Compare options across criteria that matter: reliability, scalability, security, compliance, cost, latency, complexity, operability, maintainability, team familiarity, migration effort, and lock-in.
   - Express decision drivers as measurable fitness functions when possible: p95/p99 latency, availability target, RTO/RPO, error budget, throughput, cost target, audit requirement, or compliance control.

5. Write the ADR.
   - Start with Markdown.
   - Use the Lite or Full section model from `references/adr-standards.md`.
   - Make the decision explicit and defensible.
   - Be honest about trade-offs, negative consequences, assumptions, risks, and open questions.
   - Use `Consequences` for long-term architectural effects and `Risks and Mitigations` for implementation or rollout hazards.

6. Export requested formats.
   - Markdown: produce the canonical editable source.
   - DOCX: use the Documents skill workflow when available; render to page images and visually inspect before delivery.
   - PPTX: use the Presentations skill workflow when available; create editable, presentation-native slides and render preview PNGs before delivery.
   - PDF: generate from the final source or verified HTML/print workflow; check page count and visual preview.
   - If the user asks for all formats, deliver `.md`, `.docx`, `.pptx`, and `.pdf`.

7. Validate before final delivery.
   - Confirm the ADR tier is appropriate.
   - Confirm all key claims are either cited, evidenced, or marked as assumptions.
   - Confirm the chosen option is compared against credible alternatives.
   - Confirm implementation, rollback, acceptance, observability, and action items are concrete.
   - Confirm generated documents do not have clipped text, overlapping content, broken tables, unreadable slides, or missing pages.

## Output Assets

Reusable starter templates are bundled in `assets/`:

- `ADR_TEMPLATE.md`, `ADR_TEMPLATE.docx`, `ADR_TEMPLATE.pptx`, `ADR_TEMPLATE.pdf`
- `ADR_TEMPLATE_LITE.md`, `ADR_TEMPLATE_LITE.docx`, `ADR_TEMPLATE_LITE.pptx`, `ADR_TEMPLATE_LITE.pdf`

Use these as starting points when the user asks for a reusable template or wants a blank ADR package.

## Bundled Scripts

- `scripts/build_adr_docx_templates.py`: regenerate Full and Lite DOCX templates from the bundled Markdown assets into the current working directory.
- `scripts/build_adr_ppt_pdf_templates.mjs`: regenerate Full and Lite PPTX/PDF templates plus preview files into the current working directory. Set `NODE_PATH` to the bundled Node modules when needed. Headless Chrome may require approval in sandboxed environments.

## Detailed Standards

Read `references/adr-standards.md` when:

- building a full ADR,
- deciding between Lite and Full,
- validating section completeness,
- producing enterprise-ready deliverables,
- or creating DOCX/PPTX/PDF outputs.
