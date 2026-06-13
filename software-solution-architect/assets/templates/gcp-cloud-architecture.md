# Google Cloud Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define a Google Cloud-specific production architecture. Audience: solution architects, Google Cloud platform, security, engineering, operations, networking, and finance.

## Input Contract
Requires workload requirements, organization/folder/project model, regions/zones, IAM, VPC/networking constraints, data/integration needs, NFRs, and compliance needs.

## Output Contract
Produces Google Cloud architecture with organization/project topology, IAM, services, operations, cost, backup, DR, risks, and evidence.

## Requirement and Context Summary
- Workload:
- Google Cloud driver:
- Criticality:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Google Cloud Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Organization/folder/project view.
- VPC/subnet/firewall/routing view.
- IAM and service account flow.
- Service topology.
- Observability and DR view.

## Template-Specific Content
- Organization, folders, projects, and environment separation.
- Region and zone strategy.
- IAM, service accounts, workload identity, and organization policies.
- VPC, subnet, firewall, Cloud DNS, load balancing, private connectivity, and egress controls.
- Google Cloud service selection and quotas.
- Secret Manager/KMS/certificates.
- Cloud Logging, Cloud Monitoring, tracing/profiling where applicable.
- Backup, restore, multi-region/DR, and reliability testing.
- Billing accounts, labels, budgets, and cost controls.
- Google Cloud Architecture Framework mapping.

## Decisions and Rationale
| Google Cloud Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Organization/project and VPC topology are explicit.
- [ ] IAM and organization policies are defined.
- [ ] Service quotas, cost controls, backup, and DR are reviewed.
- [ ] Observability and incident readiness are defined.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The Google Cloud architecture is accepted when platform, security, networking, operations, and engineering approve the design and residual risks.
