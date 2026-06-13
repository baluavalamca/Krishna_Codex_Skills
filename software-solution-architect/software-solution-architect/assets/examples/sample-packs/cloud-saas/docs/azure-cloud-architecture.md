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
