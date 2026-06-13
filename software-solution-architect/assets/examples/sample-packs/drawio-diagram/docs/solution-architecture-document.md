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
