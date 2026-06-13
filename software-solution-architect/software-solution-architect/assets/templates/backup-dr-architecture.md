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
