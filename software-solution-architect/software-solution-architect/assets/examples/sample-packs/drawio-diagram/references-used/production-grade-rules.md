# Production-Grade Rules

Apply these rules to every generated architecture artifact.

## Required Contract

Every template and output must include:

- Document metadata: title, version, owner, date, status, reviewers, approvals.
- Purpose and audience.
- Input contract: user-provided inputs, researched inputs, and explicit assumptions.
- Output contract: format, audience depth, and expected follow-up use.
- Requirement and context summary.
- Scope: in scope and out of scope.
- Stakeholders and concerns.
- Assumptions, constraints, and dependencies.
- Architecture views and diagrams required for the artifact.
- Template-specific content.
- Decisions and rationale.
- Risks, gaps, and open questions.
- Validation checklist.
- Evidence and source references.
- Signoff criteria.

## Evidence Rule

Major platform, security, cloud, compliance, identity, networking, storage, reliability, pricing-sensitive, or product-capability claims require one of:

- A user-provided source reference.
- A current official or primary source link.
- An explicit assumption marked for confirmation.

## Traceability Rule

Trace business requirements to:

- Architecturally significant requirements.
- NFRs and quality scenarios.
- Architecture decisions.
- Architecture views/diagrams.
- Security, operations, backup, DR, and validation checks.

## Diagram Rule

Every diagram must have:

- Title and scope.
- Legend/key.
- Element type.
- Element responsibility.
- Technology/runtime where known.
- Relationship labels.
- Protocol/event/data-flow labels where relevant.
- Boundary labels for trust zones, networks, environments, tenants, or ownership.

## Security Rule

Include security controls where relevant:

- Identity provider and authentication.
- Authorization model.
- Secrets and key management.
- Encryption in transit and at rest.
- Network segmentation and ingress/egress controls.
- Logging and auditability.
- Threat model and abuse cases.
- Vulnerability verification and secure SDLC gates.
- Data classification, retention, and privacy controls.

## Operations Rule

Include production operations where relevant:

- Health checks, logs, metrics, traces, alerts, dashboards.
- SLOs, SLIs, error budgets, and escalation.
- Runbook and support ownership.
- Capacity and scaling plan.
- Backup and restore plan.
- DR and failover plan.
- Patch, upgrade, rollback, and change-management approach.

## Validation Rule

Do not call an artifact complete if:

- Required sections are missing.
- Unresolved placeholders remain.
- There are no source references or assumptions.
- Diagrams lack labels, scope, or legend.
- NFRs are missing or unmeasurable.
- Security, observability, backup, DR, or operational readiness are omitted for production systems.
- Risks, open questions, or signoff criteria are absent.
