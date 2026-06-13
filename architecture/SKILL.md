---
name: architecture
description: Create or evaluate research-grounded architecture decision records (ADRs), compare system design options, document technical trade-offs and consequences, review architecture proposals, or design a component from requirements and constraints. Use when choosing between technologies such as Kafka vs SQS, SQL vs NoSQL, sync vs async workflows, monolith vs microservices, cloud services, AI agents, managed platforms, or when the user asks for an ADR, design decision, architecture review, trade-off analysis, system design recommendation, or official-docs-grounded architecture decision.
---

# Architecture

Create an Architecture Decision Record (ADR) or evaluate a system design with explicit options, trade-offs, consequences, evidence, and follow-up work.

## Workflow

1. Clarify the decision scope: identify the system, decision, stakeholders, timeline, and whether the user wants a new ADR, an evaluation of an existing proposal, or a component/system design.
2. Extract constraints before recommending: note functional requirements, non-functional requirements, operational constraints, security/compliance needs, budget, migration constraints, team expertise, and known deadlines.
3. Run the research gate before drafting recommendations for modern, cloud, AI, security, compliance, pricing-sensitive, or fast-changing technology decisions.
4. Identify realistic options: include the user's preferred option plus credible alternatives. Name each option clearly.
5. Compare options across dimensions that matter for the decision: complexity, cost, scalability, latency, reliability, operability, security, ecosystem maturity, team familiarity, migration effort, and lock-in.
6. Make a clear decision or recommendation when enough context exists. If context is missing, state assumptions and frame the recommendation as conditional.
7. Document evidence, consequences, open questions, and action items so the decision can be reviewed and executed.
8. If the user asks for a Word document, DOCX, PDF, deck, or other file deliverable, create that artifact after the ADR content is grounded. For DOCX deliverables, use the Documents skill workflow: generate the document, render it to page images, inspect the rendered pages, fix layout issues, and only then provide the final file link.

## Research Gate

Do not produce a final ADR for a modern platform, cloud service, AI system, security-sensitive design, compliance-sensitive design, or recently changed technology without first grounding the decision in current official or primary sources.

Before writing the ADR:

- Search official documentation first: vendor docs, standards bodies, product docs, API references, architecture centers, service limits, reliability docs, pricing docs when cost is material, and security guidance.
- For Microsoft/Azure decisions, use Microsoft Learn and Azure REST/API documentation as primary sources. Prefer current Azure AI Foundry, Azure Monitor, Azure Well-Architected, identity, networking, and service-specific docs over memory.
- For OpenAI decisions, use official OpenAI documentation.
- For open-source technologies, prefer official docs, RFCs, release notes, project docs, or primary design documents.
- Verify any claim that could have changed recently: product names, preview/GA status, deprecations, service limits, supported authentication modes, networking options, pricing-sensitive behavior, quotas, and regional availability.
- Capture source URLs and the exact facts used from each source in a short "Evidence Reviewed" section.
- Separate verified facts from assumptions. If project-specific context is missing, call it out as an open question rather than inventing details.
- Avoid final recommendations that depend on unverified capabilities. If a capability is uncertain, mark the decision as conditional and list the verification action.

Minimum evidence checklist:

- Product/service capability and fit.
- Integration mechanism or API/tooling path.
- Identity and authorization model.
- Network/security posture.
- Reliability/operability behavior.
- Limits, preview status, or lifecycle/deprecation notes when relevant.
- Cost drivers when the decision meaningfully affects spend.

## ADR Format

Use this structure for ADR outputs unless the user requests a different format:

```markdown
# ADR-[number]: [Title]

**Status:** Proposed | Accepted | Deprecated | Superseded
**Date:** [Date]
**Deciders:** [Who needs to sign off]

## Evidence Reviewed
- [Source title](URL): [Verified fact used in this ADR]
- [Source title](URL): [Verified fact used in this ADR]

## Assumptions
- [Assumption that needs confirmation]

## Context
[What is the situation? What forces are at play?]

## Decision
[What change, technology, pattern, or direction is proposed?]

## Options Considered

### Option A: [Name]
| Dimension | Assessment |
|-----------|------------|
| Complexity | [Low/Medium/High with reason] |
| Cost | [Assessment] |
| Scalability | [Assessment] |
| Team familiarity | [Assessment] |

**Pros:** [List]
**Cons:** [List]

### Option B: [Name]
[Same format]

## Trade-off Analysis
[Key trade-offs between options with clear reasoning]

## Consequences
- [What becomes easier]
- [What becomes harder]
- [What risks or follow-up decisions remain]

## Action Items
1. [ ] [Implementation step]
2. [ ] [Follow-up]
```

## Deliverables

- If the user asks only for an ADR, provide the ADR in the response.
- If the user asks for a Word document or DOCX, create a polished `.docx` with the ADR sections, source links, assumptions, options, trade-offs, consequences, open questions, and action items.
- For DOCX output, always render and visually inspect the document before delivery. Do not deliver a DOCX based only on generated file existence or XML inspection.
- If the user asks for both chat output and a document, provide a concise summary in chat and link the final document.
- If a requested artifact requires another skill, use that skill after completing this skill's research gate.

## Evaluation Mode

When reviewing an existing design proposal:

- Summarize the proposed architecture in neutral terms.
- Call out assumptions, missing requirements, and unclear ownership.
- Evaluate the proposal against stated constraints and likely production concerns.
- Identify failure modes, scaling bottlenecks, operational burdens, and migration risks.
- Recommend specific changes rather than only listing concerns.
- If appropriate, convert the review into an ADR using the standard format.

## System Design Mode

When designing a new component or system:

- Start with requirements and constraints, grouped as functional and non-functional.
- Propose the main components, data flows, dependencies, storage choices, integration boundaries, and operational model.
- Include API/event contracts, consistency model, failure handling, observability, rollout/migration plan, and security considerations when relevant.
- Present trade-offs explicitly; avoid pretending there is a single universally best architecture.
- End with open questions and action items if more discovery is needed.

## Quality Bar

- State constraints upfront because timeline, throughput, latency, cost, compliance, and team expertise can change the right answer.
- Prefer concrete reasoning over generic pros and cons.
- Treat non-functional requirements as first-class: reliability, operability, cost, security, maintainability, and change management often decide the architecture.
- Use current official docs or primary sources when recommending modern cloud services, managed platforms, pricing-sensitive choices, AI systems, security controls, compliance-sensitive designs, or recently changed product capabilities.
- Say "draft" when the ADR depends on assumptions or missing project context.
- Include source links in the ADR when research was required.
- Never present a source-backed claim without having checked the source during the current task when the fact may be unstable.
