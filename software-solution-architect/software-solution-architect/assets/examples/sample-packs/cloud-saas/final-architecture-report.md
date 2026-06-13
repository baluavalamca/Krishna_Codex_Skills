# Final Architecture Report

Generated: 2026-05-08

## Executive Summary
This report assembles validated architecture artifacts. Confirm all open risks, assumptions, and signoff criteria before treating it as approved.

## Table of Contents
1. Architecture Vision Template
2. Solution Architecture Document Template
3. Non-Functional Requirements Catalog Template
4. Security Architecture Template
5. Data Architecture Template
6. Integration Architecture Template
7. Observability Architecture Template
8. Backup and DR Architecture Template
9. Well-Architected Review Template
10. Production Readiness Review Template
11. Architecture Governance Checklist Template
12. Architecture Decision Record Template
13. Architecture Intake Template
14. Azure Cloud Architecture Template
15. C4 Architecture Diagram Pack Template
16. Cloud Architecture Template
17. draw.io Architecture Diagram Template

---

# Architecture Vision Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define the target architecture direction before detailed design. Audience: sponsor, senior solution architect, enterprise architect, engineering, security, platform, and operations.

## Input Contract
Requires business drivers, target capabilities, constraints, success criteria, stakeholders, and any current-state context.

## Output Contract
Produces a concise architecture vision with direction, principles, risks, and success criteria.

## Requirement and Context Summary
- Business drivers:
- Current trigger:
- Target outcome:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Concern | Architecture Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- High-level context diagram:
- Capability view:
- Deployment direction:

## Template-Specific Content
- Target direction.
- Architecture principles.
- High-level capabilities.
- Candidate architecture style.
- Success criteria.
- Major risks and tradeoffs.

## Decisions and Rationale
| Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Direction is understandable without detailed design.
- [ ] Principles constrain later decisions.
- [ ] Success criteria are measurable.
- [ ] Risks are visible before design starts.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The vision is accepted when stakeholders agree it is the correct design direction and authorizes detailed architecture work.

---

# Solution Architecture Document Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Provide the primary production-grade software solution architecture. Audience: business stakeholders, architects, engineering, security, platform, operations, support, and approvers.

## Input Contract
Requires requirements, NFRs, platform context, integration needs, data needs, security constraints, current state if applicable, and official-source research.

## Output Contract
Produces a full solution architecture document in Markdown, with diagrams, decisions, risks, evidence, and validation summary.

## Requirement and Context Summary
- Business requirement:
- Architecturally significant requirements:
- Quality goals:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Concern | View/Section Addressing It |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- C4 context.
- C4 container.
- Component view where useful.
- Runtime/data/integration flow.
- Deployment view.

## Template-Specific Content
- Architecture drivers and architecturally significant requirements.
- Requirement-to-architecture traceability matrix.
- Solution strategy and major tradeoffs.
- Building blocks and responsibility matrix.
- Interface contracts for APIs, events, batch jobs, files, and external systems.
- Runtime scenarios for critical user/system flows.
- Deployment environments and topology.
- Data architecture: ownership, classification, storage, retention, lineage, backup, and reporting.
- Integration architecture: auth, payloads, versioning, retries, idempotency, limits, errors, audit, contract tests.
- Security architecture: assets, trust boundaries, identity, authorization, secrets, encryption, threat controls, secure SDLC gates.
- NFR quality scenarios with measurable stimulus, response, metric, target, and validation method.
- Observability, operations, runbooks, support model, capacity, backup, restore, and DR.
- Acceptance evidence and production readiness gates.
- Risks, technical debt, and accepted exceptions.
- Glossary.

### Requirement-to-Architecture Traceability

| Requirement ID | Architecturally Significant Requirement | Architecture Response | Decision/ADR | Diagram/View | Validation Evidence |
|---|---|---|---|---|---|

### Quality Attribute Scenarios

| Quality Attribute | Scenario/Stimulus | Environment | Response | Measure/Target | Validation Method | Owner |
|---|---|---|---|---|---|---|

### Building Blocks and Responsibilities

| Component | Responsibility | Technology | Owner | Scaling Model | Failure Mode | Operational Signal |
|---|---|---|---|---|---|---|

### Interface Contracts

| Interface | Type | Producer | Consumer | Auth | Payload/Schema | Failure Handling | Contract Test |
|---|---|---|---|---|---|---|---|

### Runtime Scenarios

| Scenario | Trigger | Components Involved | Data Flow | Failure/Retry Behavior | Observability |
|---|---|---|---|---|---|

### Deployment Environments

| Environment | Purpose | Topology | Access Controls | Configuration/Secrets | Release Gate | Rollback |
|---|---|---|---|---|---|---|

### Security and Trust Boundaries

| Boundary | Assets Protected | Controls | Threats | Mitigations | Residual Risk |
|---|---|---|---|---|---|

### Acceptance Evidence

| Gate | Evidence Required | Source | Owner | Status |
|---|---|---|---|---|

## Decisions and Rationale
| Decision | Options Considered | Rationale | Consequence |
|---|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Requirements trace to architecture sections.
- [ ] Architecturally significant requirements trace to decisions, diagrams, and validation evidence.
- [ ] Quality scenarios are measurable and testable.
- [ ] Interface contracts include auth, schema, failure handling, and contract tests.
- [ ] Runtime scenarios include failure and observability behavior.
- [ ] Deployment environments include release gates and rollback.
- [ ] Security trust boundaries and residual risks are documented.
- [ ] Diagrams include title, scope, legend, labels, and responsibilities.
- [ ] NFRs are measurable.
- [ ] Security, observability, backup, and DR are addressed.
- [ ] Acceptance evidence is listed for production gates.
- [ ] Evidence and assumptions are explicit.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The document is accepted when architecture, security, platform, operations, and delivery stakeholders can proceed without rediscovering major design decisions.

---

# Non-Functional Requirements Catalog Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define measurable quality requirements for the solution. Audience: architects, engineering, QA, security, platform, operations, and business owners.

## Input Contract
Requires business criticality, expected users, usage patterns, compliance needs, performance goals, availability needs, and operational constraints.

## Output Contract
Produces a measurable NFR catalog with quality scenarios and validation method.

## Requirement and Context Summary
- Business criticality:
- Workload profile:
- Compliance context:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Quality Concern | Priority |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- NFR traceability view:
- Quality scenario map:

## Template-Specific Content
- Availability and resilience.
- Scalability and capacity.
- Latency and throughput.
- Security and privacy.
- Compliance and audit.
- Observability and supportability.
- Backup, restore, and DR.
- Maintainability and extensibility.
- Cost and sustainability.

### Quality Scenario Catalog

| NFR ID | Quality Attribute | Stimulus | Environment | Response | Measure/Target | Priority | Owner | Validation Method | Evidence |
|---|---|---|---|---|---|---|---|---|---|

### NFR Traceability

| NFR ID | Architecture Decision | Component/View | Test/Monitoring Evidence | Status |
|---|---|---|---|---|

## Decisions and Rationale
| NFR Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Each NFR is measurable.
- [ ] Priority and owner are assigned.
- [ ] Validation method is defined.
- [ ] NFRs trace to architecture decisions.
- [ ] Quality scenarios include stimulus, response, metric, target, and evidence.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The catalog is accepted when stakeholders agree the quality bar and validation method are realistic.

---

# Security Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define identity, access, threat controls, secure SDLC, data protection, network security, audit, and verification. Audience: security architects, solution architects, engineering, platform, operations, compliance, and risk owners.

## Input Contract
Requires data classification, user types, trust boundaries, regulatory context, identity provider, platform, integrations, and threat assumptions.

## Output Contract
Produces security architecture, threat controls, verification checklist, and residual risks.

## Requirement and Context Summary
- Security objectives:
- Protected assets:
- Compliance context:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Security Concern | Control |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Trust boundary diagram.
- Identity and access flow.
- Network security view.
- Threat model view.

## Template-Specific Content
- Identity and authentication.
- Authorization model.
- Secrets and key management.
- Encryption in transit and at rest.
- Network security.
- Threat model and mitigations.
- Assets, actors, entry points, trust boundaries, abuse cases, and residual risk.
- NIST SSDF practice mapping for secure development.
- OWASP ASVS mapping for web/API security verification where relevant.
- Logging and audit.
- Secure SDLC and verification gates.
- Residual risk.

### Threat Model

| Asset | Actor | Entry Point | Trust Boundary | Threat/Abuse Case | Mitigation | Verification | Residual Risk |
|---|---|---|---|---|---|---|---|

### Security Verification Mapping

| Control Area | Standard/Source | Requirement | Evidence | Owner | Status |
|---|---|---|---|---|---|

## Decisions and Rationale
| Security Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Identity and authorization are explicit.
- [ ] Trust boundaries are documented.
- [ ] Data protection is defined.
- [ ] Threats and mitigations are mapped.
- [ ] Verification uses NIST SSDF or OWASP ASVS where relevant.
- [ ] Residual risks are explicitly accepted or assigned.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The security architecture is accepted when security reviewers approve controls, residual risks, and verification gates.

---

# Data Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define data ownership, storage, flows, classification, retention, migration, reporting, backup, and recovery. Audience: architects, data owners, engineering, security, compliance, operations, and analytics.

## Input Contract
Requires data entities, sources, consumers, storage needs, classification, retention, reporting, migration, and recovery expectations.

## Output Contract
Produces an architecture-level data design with governance and operational controls.

## Requirement and Context Summary
- Business data scope:
- Critical data domains:
- Reporting needs:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Data Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Logical data view.
- Data flow and lineage view.
- Storage and replication view.

## Template-Specific Content
- Entities and authoritative sources.
- Data ownership.
- Data classification and privacy.
- Storage selection and retention.
- Migration and reconciliation.
- Backup and restore.
- Reporting and analytics.
- Data quality checks.

## Decisions and Rationale
| Data Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Critical data has owner and classification.
- [ ] Retention and deletion are defined.
- [ ] Backup and restore are defined.
- [ ] Data flows and consumers are visible.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The data architecture is accepted when data owners and security agree the design is accurate and governable.

---

# Integration Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define how systems exchange data and commands through APIs, events, batch, files, SaaS, or partner integrations. Audience: architects, engineers, API owners, data owners, security, operations, and QA.

## Input Contract
Requires systems, endpoints, event topics, payloads, auth, ownership, limits, SLAs, and failure expectations.

## Output Contract
Produces integration contracts, flows, failure handling, and test requirements.

## Requirement and Context Summary
- Integration goals:
- Producers:
- Consumers:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Integration Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Integration context diagram.
- Sequence/event flow diagram.
- Error and retry flow.

## Template-Specific Content
- Integration inventory.
- API/event/batch/file contracts.
- Auth and authorization.
- Payload schemas and versioning.
- Retry, idempotency, replay, and dead-letter handling.
- Rate limits, timeouts, and circuit breakers.
- Audit, tracing, and contract tests.

## Decisions and Rationale
| Integration Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Every integration has owner, auth, payload, and SLA.
- [ ] Failure behavior is defined.
- [ ] Observability and audit are defined.
- [ ] Contract tests are specified.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The integration architecture is accepted when producers and consumers approve the contract and failure model.

---

# Observability Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define logs, metrics, traces, dashboards, SLOs, alerts, health checks, audit events, and ownership. Audience: architects, SRE, operations, engineering, security, and support.

## Input Contract
Requires critical journeys, services, dependencies, incident history, SLO targets, compliance needs, and tooling constraints.

## Output Contract
Produces observability architecture with signals, dashboards, alerts, retention, and operational ownership.

## Requirement and Context Summary
- Critical journeys:
- Operational goals:
- Tooling constraints:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Observability Concern | Signal/Control |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Telemetry flow.
- Dashboard map.
- Alert and escalation flow.

## Template-Specific Content
- Logs, metrics, traces, events.
- Health checks and synthetic probes.
- SLOs and SLIs.
- Dashboards by audience.
- Alerts and escalation.
- Audit events and retention.
- Runbook links and ownership.

## Decisions and Rationale
| Observability Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Critical journeys have signals.
- [ ] Alerts have owner and escalation.
- [ ] Dashboards match audiences.
- [ ] Retention and access controls are defined.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The observability architecture is accepted when operators can detect, triage, and escalate failures using defined signals.

---

# Backup and DR Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define backup, restore, high availability, disaster recovery, RPO, RTO, failover, and DR testing. Audience: architects, operations, infrastructure, cloud/platform, database, security, and business continuity owners.

## Input Contract
Requires business criticality, data stores, dependencies, RPO/RTO targets, topology, backup tools, and compliance constraints.

## Output Contract
Produces backup and DR architecture with procedures, ownership, evidence, and test criteria.

## Requirement and Context Summary
- Critical services:
- Critical data:
- Business impact:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Recovery Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Backup topology.
- HA topology.
- DR failover/failback view.
- Dependency map.

## Template-Specific Content
- RPO/RTO by service and data store.
- Backup schedule, retention, encryption, immutability.
- Restore procedure and test cadence.
- Replication and failover.
- Failback and reconciliation.
- DR roles and communications.
- Evidence capture.

## Decisions and Rationale
| Recovery Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] RPO/RTO are defined.
- [ ] Backup and restore are testable.
- [ ] Failover and failback are documented.
- [ ] Dependencies are mapped.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The backup and DR architecture is accepted when restore and DR testing criteria are agreed by business and operations owners.

---

# Well-Architected Review Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Assess architecture quality across reliability, security, cost, operations, performance, and sustainability where applicable. Audience: solution architects, cloud/platform, security, operations, engineering, and business owners.

## Input Contract
Requires workload details, architecture diagrams, NFRs, production controls, cost constraints, operational model, provider selection, and provider-specific Well-Architected or architecture framework references.

## Output Contract
Produces review findings, risks, maturity, remediation roadmap, and evidence.

## Requirement and Context Summary
- Workload:
- Platform:
- Criticality:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Pillar Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Workload topology.
- Reliability and DR view.
- Security boundary view.
- Operations view.

## Template-Specific Content
- Provider/framework selected: Azure | AWS | Google Cloud | Cloud-neutral | On-prem | Hybrid.
- Provider-specific question set and source links.
- Pillar scoring model.
- Reliability review: availability, resilience, failure mode analysis, health model, backup, restore, DR, capacity.
- Security review: identity, access, network, data protection, threat model, secure SDLC, monitoring, incident response.
- Cost optimization review: cost model, budget, utilization, scaling, lifecycle, waste, ownership.
- Operational excellence review: deployment safety, observability, runbooks, incident process, automation, feedback loops.
- Performance efficiency review: resource selection, scaling, benchmarking, data/network performance, service limits.
- Sustainability review where applicable.
- Findings matrix with severity, likelihood, impact, owner, due date, remediation, waiver/acceptance, and residual risk.
- Remediation roadmap.

### Provider-Specific Question Set

| Provider | Pillar | Question/Control ID | Review Question | Evidence Required | Status | Score |
|---|---|---|---|---|---|---|
| Azure | Reliability | RE | Are critical flows rated and mapped to reliability and recovery targets? | Flow rating, RTO/RPO, health model, DR evidence |  |  |
| Azure | Security | SE | Is the security baseline aligned to compliance, Zero Trust, SDL, and platform recommendations? | Baseline, threat model, SDL gates, audit/security monitoring |  |  |
| Azure | Operational Excellence | OE | Are standard operating practices, DevOps, observability, and incident processes defined? | Runbooks, dashboards, release gates, incident process |  |  |
| AWS | Operational Excellence | OPS | How does the workload organize, prepare, operate, and evolve operations? | Operating model, observability, readiness, post-incident improvements |  |  |
| AWS | Security | SEC | How does the workload securely operate, manage identity, protect networks/data, and respond to incidents? | IAM, account separation, threat model, controls, incident runbook |  |  |
| AWS | Reliability | REL | How does the workload manage quotas, network topology, backups, fault isolation, reliability testing, and DR? | Quota review, topology, backup/restore tests, DR plan |  |  |
| AWS | Performance | PERF | How are resources, compute, storage, database, and network selected and benchmarked? | Benchmark results, resource selection rationale, performance tests |  |  |
| Google Cloud | Reliability | GCP-R | Are availability, redundancy, backup, DR, failover, and health checks designed and tested? | Architecture diagrams, DR evidence, health checks |  |  |
| Google Cloud | Security | GCP-S | Are IAM, organization policies, network controls, secrets, data protection, and audit controls defined? | IAM model, org policies, network diagram, audit logs |  |  |
| Google Cloud | Operations | GCP-OE | Are operations, observability, automation, incident response, and CI/CD controls defined? | Dashboards, alerts, runbooks, pipelines, incident process |  |  |

### Scoring

| Score | Meaning |
|---|---|
| 0 | Not assessed |
| 1 | Missing or high-risk |
| 2 | Partial, undocumented, or manual |
| 3 | Implemented but not validated |
| 4 | Implemented and validated |
| 5 | Optimized, automated, monitored, and continuously improved |

### Findings and Remediation

| Finding ID | Pillar | Severity | Likelihood | Impact | Evidence | Remediation | Owner | Due Date | Waiver/Acceptance | Residual Risk |
|---|---|---|---|---|---|---|---|---|---|---|

## Decisions and Rationale
| Review Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Each relevant pillar is reviewed.
- [ ] Provider-specific question set is used when provider is known.
- [ ] Each finding has severity, owner, due date, remediation, and residual risk.
- [ ] Risk acceptance or waiver is documented for unresolved high/critical findings.
- [ ] Findings have severity and owner.
- [ ] Remediation is prioritized.
- [ ] Exceptions are documented.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The review is accepted when risks and remediation owners are agreed.

---

# Production Readiness Review Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Validate whether the solution is ready for production from an architecture perspective. Audience: architecture board, engineering, security, platform, operations, support, and business owners.

## Input Contract
Requires final architecture, test evidence, security evidence, deployment plan, runbooks, monitoring, backup/DR evidence, and known risks.

## Output Contract
Produces readiness status, blockers, risks, required actions, and signoff recommendation.

## Requirement and Context Summary
- Release scope:
- Production target:
- Critical capabilities:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Readiness Concern | Status |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Production deployment view.
- Support and escalation view.
- Dependency and DR view.

## Template-Specific Content
- Reliability readiness.
- Security readiness.
- Scalability and performance readiness.
- Observability readiness.
- Backup and DR readiness.
- Supportability and runbook readiness.
- Release and rollback readiness.
- Unresolved risks and go/no-go recommendation.

## Decisions and Rationale
| Readiness Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Security signoff evidence exists.
- [ ] Monitoring and alerts are live.
- [ ] Backup/restore and DR are tested or exceptions approved.
- [ ] Rollback path is defined.
- [ ] Support handover is complete.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The review is accepted when all blockers are closed or explicitly accepted by accountable owners.

---

# Architecture Governance Checklist Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Validate architecture completeness and readiness for formal review/signoff. Audience: architecture board, solution architect, security, platform, operations, and delivery leadership.

## Input Contract
Requires architecture documents, diagrams, decisions, NFRs, standards, risks, and evidence.

## Output Contract
Produces a checklist with pass/fail status, exceptions, actions, and signoff.

## Requirement and Context Summary
- Review scope:
- Architecture baseline:
- Governance standard:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Governance Concern | Check |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Required views:
- Missing views:
- Review notes:

## Template-Specific Content
- Requirements traceability.
- Diagram completeness.
- ADR coverage.
- NFR coverage.
- Security, data, integration, operations, backup, and DR checks.
- Standards compliance.
- Exceptions and waivers.

## Decisions and Rationale
| Governance Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Required architecture views exist.
- [ ] Decisions and rationale are captured.
- [ ] NFRs and production gates are checked.
- [ ] Exceptions have owners and dates.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The checklist is accepted when reviewers approve the architecture or formally record exceptions.

---

# Architecture Decision Record Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status: Proposed | Accepted | Superseded | Deprecated
- Reviewers:
- Approvals:

## Purpose and Audience
Record one significant architecture decision and its rationale. Audience: architects, engineers, reviewers, operations, security, and future maintainers.

## Input Contract
Requires decision question, context, constraints, options, evidence, and expected consequences.

## Output Contract
Produces a concise ADR with options, selected decision, rationale, and consequences.

## Requirement and Context Summary
- Decision question:
- Context:
- Forces:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Concern | Impact |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Related diagrams:
- Affected views:

## Template-Specific Content
- Options considered.
- Decision.
- Rationale.
- Consequences.
- Follow-up actions.
- Superseded decisions if any.

## Decisions and Rationale
| Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] One decision is captured.
- [ ] Alternatives are included.
- [ ] Rationale is tied to constraints and evidence.
- [ ] Consequences are explicit.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The ADR is accepted when deciders approve the selected option and its consequences.

---

# Architecture Intake Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Capture enough business and technical context for a senior solution architect to select the right architecture templates and identify missing information. Audience: business sponsor, product owner, solution architect, engineering lead, security, platform, and operations.

## Input Contract
Requires business requirement, goals, users, current systems, constraints, existing documents, and known deadlines. Research missing platform or regulatory context from official sources when needed.

## Output Contract
Produces an intake summary, assumptions, missing information, and recommended architecture artifact set in Markdown.

## Requirement and Context Summary
- Business goals:
- Requirement summary:
- User groups:
- Existing systems:
- Key constraints:
- Known deadlines:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Concern | Impact |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Required now:
- Required later:
- Not applicable:

## Template-Specific Content
- Business capabilities needed.
- Existing documents reviewed.
- Unknowns and clarification queue.
- Recommended template pack.

## Decisions and Rationale
| Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Business goal is explicit.
- [ ] Stakeholders and concerns are captured.
- [ ] Missing information is listed.
- [ ] Recommended template pack is justified.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The intake is accepted when stakeholders agree the scope, gaps, and next architecture artifacts are clear.

---

# Azure Cloud Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define an Azure-specific production architecture. Audience: solution architects, Azure platform, security, engineering, operations, networking, and finance.

## Input Contract
Requires workload requirements, Azure landing-zone assumptions, subscriptions, regions, identity model, network constraints, data/integration needs, NFRs, and compliance needs.

## Output Contract
Produces Azure architecture with subscription/resource topology, network, identity, services, operations, cost, backup, DR, risks, and evidence.

## Requirement and Context Summary
- Workload:
- Azure driver:
- Criticality:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Azure Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Azure landing-zone view.
- Subscription/resource group view.
- VNet/private connectivity view.
- Identity and access flow.
- Monitoring and DR view.

## Template-Specific Content
- Management group/subscription/resource group structure.
- Region and availability-zone strategy.
- Microsoft Entra ID, managed identities, RBAC, privileged access.
- VNet, subnet, private endpoint, DNS, firewall/WAF, ingress/egress.
- Azure service selection and service limits.
- Key Vault/secrets/certificates.
- Azure Monitor/Application Insights/log analytics.
- Backup, restore, replication, and DR.
- Azure Policy, tagging, budget, and cost governance.
- Well-Architected review mapping.

## Decisions and Rationale
| Azure Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Azure identity and network topology are explicit.
- [ ] Regions/zones and DR strategy are justified.
- [ ] Service limits, lifecycle, and cost controls are reviewed.
- [ ] Monitoring, backup, and security controls are defined.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The Azure architecture is accepted when platform, security, networking, operations, and engineering approve the design and residual risks.

---

# C4 Architecture Diagram Pack Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Create understandable architecture diagrams using C4-style levels and deployment views. Audience: executives, architects, engineers, security, platform, operations, and support.

## Input Contract
Requires system boundary, users, external systems, containers, components, deployment nodes, technologies, and relationships.

## Output Contract
Produces diagram source and review notes in Markdown. If requested, also produces draw.io XML, `.drawio`, PlantUML, C4-PlantUML, or Structurizr DSL.

## Requirement and Context Summary
- System purpose:
- Audience:
- Diagram scope:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Diagram Concern | Diagram Level |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- System context diagram.
- Container diagram.
- Component diagram where useful.
- Deployment diagram.
- Dynamic/runtime diagram where useful.

## Template-Specific Content
- Diagram title and scope.
- Legend/key.
- Element names, types, responsibilities, and technologies.
- Relationship labels and protocols.
- Trust boundaries and environment boundaries.
- Output format: Mermaid, PlantUML, C4-PlantUML, Structurizr DSL, draw.io XML, or visual image-based diagram.
- Component image/icon inventory when visual diagrams are requested.
- Diagram review notes.

## Decisions and Rationale
| Diagram Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Every diagram has title, scope, and legend.
- [ ] Every element has type and responsibility.
- [ ] Relationships are directional and labeled.
- [ ] Protocols/technologies are shown where relevant.
- [ ] Requested output format is present.
- [ ] draw.io XML is valid when requested.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The diagram pack is accepted when each target audience can interpret the architecture without a live narrator.

---

# Cloud Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define the cloud architecture across accounts/subscriptions/projects, identity, network, services, cost, monitoring, backup, and DR. Audience: cloud architects, solution architects, platform, security, engineering, operations, and finance.

## Input Contract
Requires cloud provider, region needs, workload profile, landing zone standards, IAM model, network constraints, data needs, and NFRs.

## Output Contract
Produces provider-specific or provider-neutral cloud architecture with production controls and evidence.

## Requirement and Context Summary
- Cloud provider:
- Workload type:
- Business criticality:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Cloud Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Landing zone view.
- Network view.
- Service topology.
- Deployment and DR view.

## Template-Specific Content
- Account/subscription/project structure.
- Region and availability strategy.
- IAM and service identities.
- Network, ingress, egress, private connectivity.
- Managed service selection.
- Cost controls and tagging.
- Monitoring, backup, and DR.
- Limits, quotas, and lifecycle notes.

## Decisions and Rationale
| Cloud Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Landing zone assumptions are explicit.
- [ ] IAM and network controls are defined.
- [ ] Cost and operational controls are included.
- [ ] Backup and DR are addressed.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The cloud architecture is accepted when cloud, security, operations, and engineering approve the target topology and controls.

---

# draw.io Architecture Diagram Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Generate an editable draw.io/diagrams.net architecture diagram in `.drawio` or `.xml` format. Audience: architects, engineering, security, platform, operations, support, and client stakeholders.

## Input Contract
Requires architecture scope, diagram type, components, responsibilities, technologies, relationships, protocols, boundaries, target layout, and optional icon/component-image assets.

## Output Contract
Produces plain draw.io XML with an `<mxfile>` root. If requested, also produces a Markdown explanation and a component image/icon inventory.

## Requirement and Context Summary
- Diagram goal:
- Diagram type:
- Target audience:
- Editable output file:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Diagram Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:
- Image/icon dependencies:

## Architecture Views and Diagrams
- draw.io XML page name:
- Diagram title:
- Diagram scope:
- Legend/key:
- Boundaries:

## Template-Specific Content
- Component inventory: name, type, responsibility, technology, owner.
- Relationship inventory: source, target, label, protocol/data/event, direction.
- Boundary inventory: cloud/on-prem zone, environment, trust boundary, tenant, team ownership.
- Visual asset inventory: component, image/icon source, path/data URI, usage, provenance.
- Layout plan: groups, swimlanes, zones, coordinates, color palette.
- draw.io XML source.

## Decisions and Rationale
| Diagram Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] XML uses `<mxfile>` root and at least one `<diagram>`.
- [ ] Root cells `0` and `1` exist.
- [ ] Components have labels, types, responsibilities, and technologies where known.
- [ ] Relationships have source, target, direction, label, and protocol/data/event where relevant.
- [ ] Diagram includes title, scope, legend, and boundaries.
- [ ] Component images/icons are stable and documented when used.
- [ ] `scripts/validate_drawio_xml.py` passes.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The diagram is accepted when the `.drawio`/XML file opens in diagrams.net/draw.io and reviewers can understand the architecture without losing editability.
