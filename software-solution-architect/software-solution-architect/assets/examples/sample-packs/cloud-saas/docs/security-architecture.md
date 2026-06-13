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
