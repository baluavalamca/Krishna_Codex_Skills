# ADR Standards

## Lite vs Full

Use Lite ADR for bounded, low-risk decisions:
- one team,
- one component or local application pattern,
- limited cost or operational impact,
- no material security, compliance, cloud, or migration risk.

Use Full ADR for high-impact decisions:
- cloud infrastructure,
- security or compliance,
- AI, data, integration, or platform architecture,
- cross-team ownership,
- material cost,
- production reliability,
- migration or rollback risk,
- decisions likely to be audited later.

## Full ADR Sections

Use this structure for enterprise-grade ADRs:

1. Context
2. Out of Scope
3. Scope
4. Decision Drivers
5. Assumptions
6. Options Considered
7. Trade-off Analysis
8. Decision
9. Consequences
10. Security and Compliance Impact
11. Operational Impact
12. Cost Impact
13. Risks and Mitigations
14. Migration / Rollout Plan
15. Rollback Plan
16. Acceptance Criteria
17. Evidence Reviewed
18. Action Items
19. Open Questions
20. Glossary
21. Architecture Diagram

## Lite ADR Sections

Use this structure for lightweight ADRs:

1. Context
2. Out of Scope
3. Decision Drivers
4. Options Considered
5. Decision
6. Consequences
7. Risks and Mitigations
8. Acceptance Criteria
9. Evidence Reviewed
10. Action Items

## Metadata

Include:

- Status: Proposed, Accepted, Deprecated, or Superseded
- Date
- Last Validated
- Deciders
- Stakeholders for Full ADRs
- Consulted for Lite ADRs
- Related ADRs
- Review Date for Full ADRs

## Research Gate

Before writing a final ADR for cloud, AI, security, compliance, pricing-sensitive, standards-based, or fast-changing technology decisions:

- Research official documentation first.
- Verify product names, supported capabilities, limits, lifecycle status, regional availability, quotas, security controls, identity model, network posture, reliability behavior, and cost drivers.
- Use official vendor docs, standards docs, API docs, reliability docs, security docs, pricing docs, and release notes.
- Include user-provided documents as project-specific evidence.
- Put verified facts in `Evidence Reviewed`.
- Put uncertain project facts in `Assumptions` or `Open Questions`.

## Decision Drivers

Prefer measurable fitness functions:

- Reliability: availability target, RTO/RPO, error budget, retry behavior.
- Scalability: peak load, throughput, growth target.
- Security: identity model, encryption, audit, secrets, network exposure.
- Compliance: SOC 2, HIPAA, PCI, GDPR, internal controls.
- Cost: 3-year TCO, cost per transaction, license cost, support cost.
- Latency: p95/p99 target.
- Operability: monitoring, alerting, logging, runbook, on-call impact.
- Maintainability: code ownership, extension model, team familiarity.
- Lock-in: migration path, portability, proprietary APIs.

## Trade-Offs

Compare at least two credible options. For high-impact decisions, prefer three:

- preferred option,
- credible alternative,
- conservative or status-quo option.

Use a matrix for fast stakeholder scanning, then add prose explaining the decisive trade-offs.

## Consequences vs Risks

Use `Consequences` for long-term architectural effects:
- what becomes easier,
- what becomes harder,
- what costs or constraints become permanent,
- what future decisions are shaped by this one.

Use `Risks and Mitigations` for immediate implementation or rollout hazards:
- duplicate processing,
- outage risk,
- migration failure,
- queue backlog,
- data inconsistency,
- cost overrun,
- lack of observability,
- team readiness.

## Rollback and PONR

Full ADR rollback plans must include:

- rollback trigger conditions,
- technical rollback steps,
- data recovery steps,
- owner,
- communication plan,
- Point of No Return (PONR).

PONR is the stage after which rollback is no longer possible without data loss, customer impact, or manual remediation.

## Acceptance Criteria

Use testable criteria. Prefer automation:

- CI/CD checks pass.
- Integration tests pass.
- Security review completed.
- Load test proves target p95/p99 latency at required load.
- Dashboards, alerts, logs, traces, and runbooks are live.
- Failure scenarios are tested.
- Documentation is updated.

## Diagrams

Use a diagram when the decision affects system structure, data flow, deployment, integration, or runtime behavior.

For most Full ADRs, default to a C4 Container-level diagram. Use:

- System Context for stakeholder and system boundaries.
- Container for services, stores, gateways, and runtime responsibilities.
- Component only when lower-level design matters.
- Code only when the ADR explicitly decides implementation structure.

## Multi-Format Delivery

When creating deliverables:

- Treat Markdown as canonical source.
- Create DOCX for formal review and governance.
- Create PPTX for stakeholder presentation or architecture review.
- Create PDF for immutable sharing.
- Render and visually inspect generated Word and PowerPoint pages/slides before delivery.
- Check PDF page count and preview readability.

