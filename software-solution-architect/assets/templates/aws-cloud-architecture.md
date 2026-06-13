# AWS Cloud Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define an AWS-specific production architecture. Audience: solution architects, AWS platform, security, engineering, operations, networking, and finance.

## Input Contract
Requires workload requirements, AWS account/organization model, regions/AZs, IAM, VPC/networking constraints, data/integration needs, NFRs, and compliance needs.

## Output Contract
Produces AWS architecture with account/VPC topology, IAM, services, operations, cost, backup, DR, risks, and evidence.

## Requirement and Context Summary
- Workload:
- AWS driver:
- Criticality:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | AWS Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- AWS account/organization view.
- VPC/subnet/routing view.
- IAM and workload identity flow.
- Service topology.
- Observability and DR view.

## Template-Specific Content
- AWS Organizations/account structure.
- Region/AZ and fault-isolation strategy.
- IAM roles, policies, boundaries, and workload identity.
- VPC, subnet, route table, DNS, private connectivity, security group, NACL, WAF, and egress model.
- AWS service selection and quotas.
- KMS/secrets/certificates.
- Logs, metrics, traces, alarms, and incident process.
- Backup, restore, replication, and DR.
- Cost allocation tags, budgets, pricing model, and optimization.
- AWS Well-Architected review mapping.

## Decisions and Rationale
| AWS Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Account and VPC topology are explicit.
- [ ] IAM and network controls are defined.
- [ ] Service quotas, cost controls, backup, and DR are reviewed.
- [ ] Observability and incident readiness are defined.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The AWS architecture is accepted when platform, security, networking, operations, and engineering approve the design and residual risks.
