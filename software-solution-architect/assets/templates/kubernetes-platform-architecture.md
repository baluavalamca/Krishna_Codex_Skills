# Kubernetes Platform Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define Kubernetes platform or workload architecture for cloud, on-premises, or hybrid environments. Audience: solution architects, platform engineers, SRE, security, engineering, networking, and operations.

## Input Contract
Requires hosting target, cluster model, workload types, namespaces, ingress, identity, network policies, storage, observability, deployment, security, backup, and DR requirements.

## Output Contract
Produces Kubernetes architecture with cluster topology, workload model, security, networking, deployment, operations, backup, DR, risks, and evidence.

## Requirement and Context Summary
- Platform/workload:
- Hosting target:
- Criticality:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Kubernetes Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Cluster topology.
- Namespace and workload view.
- Ingress/egress and service mesh view.
- Identity and secrets flow.
- Observability and DR view.

## Template-Specific Content
- Cluster ownership and lifecycle.
- Node pools, autoscaling, scheduling, and capacity.
- Namespaces, RBAC, service accounts, admission controls, policies.
- Ingress, load balancing, network policies, service mesh where applicable.
- Workloads, probes, resource requests/limits, disruption budgets.
- Config, secrets, image registry, supply-chain controls.
- Persistent volumes, backup, restore, and DR.
- Observability, logging, metrics, traces, alerts.
- Deployment strategy, rollback, and release gates.

## Decisions and Rationale
| Kubernetes Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Cluster and workload ownership are explicit.
- [ ] RBAC, network policies, secrets, and supply-chain controls are defined.
- [ ] Capacity, probes, disruption budgets, backup, and DR are addressed.
- [ ] Observability and release/rollback gates are defined.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The Kubernetes architecture is accepted when platform, security, networking, operations, and workload owners approve the design and residual risks.
