# Deliverable Generation

Use this guide when the user asks for final documentation, client-ready artifacts, Word, PDF, PowerPoint, or architecture diagrams.

## Output Package

Generate these artifacts when requested:

- `generated-docs/research-appendix.md`
- `generated-docs/proposal-document.md`
- `generated-docs/architecture-report.docx`
- `generated-docs/architecture-report.pdf`
- `generated-docs/executive-deck.pptx`
- `generated-docs/architecture-diagram.md`
- `generated-docs/technical-flow-diagram.md`
- `generated-docs/security-boundary-diagram.md`
- `generated-docs/networking-diagram.md`
- `generated-docs/resilience-dr-diagram.md`
- `generated-docs/operational-runbook.md`

Use the Documents, Presentations, and PDF skills/tools when available for DOCX, PPTX, and PDF creation or rendering. Always render or otherwise verify layout for final client-facing DOCX, PPTX, and PDF artifacts when the runtime supports it.

## Research Appendix

Create a research appendix that captures all official sources used. Do not bury research only in chat history.

Include:

- Source title.
- Vendor or publisher.
- URL.
- Access or research date.
- Cloud/provider area: Azure, AWS, GCP, third-party, or general architecture.
- Architecture domain: networking, load balancing, DR, backup, security, observability, identity, policy, cost, operations, integration, or data protection.
- Short relevance note.
- Design decision or YAML section influenced by the source.

Example table:

| Source | Publisher | Domain | Used For | URL |
|---|---|---|---|---|
| AWS Backup | AWS | Backup | Backup policy and restore validation | `<url>` |

## Word / PDF Report Structure

Use this structure for the DOCX/PDF architecture report:

1. Executive Summary
2. Business and Technical Context
3. Assumptions and Open Questions
4. Cloud Provider and Tooling Scope
5. Architecture as Data Model Overview
6. Target Architecture
7. Networking and Connectivity
8. Traffic Management and Load Balancing
9. Security, Identity, and Compliance
10. Observability, Monitoring, and Alerting
11. Incident, Change, and Human Approval Workflow
12. Data Protection, Backup, and Redundancy
13. Disaster Recovery and High Availability
14. AI-Assisted SRE Operating Model
15. Remediation Guardrails and Audit Model
16. Cost Management and Query Controls
17. Implementation Roadmap
18. POC Scope and Success Criteria
19. Risk and Guardrail Matrix
20. Quality Gates
21. Research Appendix

## PowerPoint Deck Structure

Use this structure for the executive PPTX:

1. Title and Client Context
2. Executive Summary
3. Current Challenges
4. Target Operating Model
5. Architecture as Data Concept
6. High-Level Architecture
7. Network and Security Boundary
8. Incident Investigation Flow
9. Human Approval and Remediation Flow
10. Observability and Golden Query Strategy
11. Data Protection, Backup, and DR
12. Governance and Audit Controls
13. Multi-Cloud Provider Mapping
14. Implementation Roadmap
15. POC Scope
16. Risks, Assumptions, and Decisions
17. Next Steps

## Diagrams To Generate

At minimum, generate:

- Logical architecture diagram.
- Technical incident flow diagram.
- Integration map.
- Security boundary diagram.
- Network topology diagram.
- Traffic management and load balancing diagram.
- Observability and telemetry flow diagram.
- Backup, redundancy, and DR flow diagram.

Keep diagram labels provider-neutral unless the user selects Azure, AWS, GCP, or a specific third-party platform.

## Traceability Rule

Every final artifact must trace back to:

- `architecture.yaml` or the master architecture model.
- The provider mapping.
- The enterprise architecture checklist.
- Official documentation or explicit user-provided context.

If a section is based on assumption rather than evidence, mark it as an assumption.
