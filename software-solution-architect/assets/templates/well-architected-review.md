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
