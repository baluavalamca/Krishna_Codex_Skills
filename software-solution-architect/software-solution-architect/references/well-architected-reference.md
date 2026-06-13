# Well-Architected Review Reference

Use this for cloud, on-premises, hybrid, and multi-cloud architecture quality reviews.

## Review Model

Every finding must include:

- Provider/framework: Azure, AWS, Google Cloud, cloud-neutral, on-prem, or hybrid.
- Pillar: reliability, security, cost, operational excellence, performance efficiency, sustainability where applicable.
- Question/control ID when available.
- Current state evidence.
- Risk statement.
- Severity: Critical, High, Medium, Low.
- Likelihood and impact.
- Owner and due date.
- Remediation.
- Acceptance/waiver status and approver.
- Residual risk.

## Scoring

| Score | Meaning |
|---|---|
| 0 | Not assessed |
| 1 | Missing or high-risk |
| 2 | Partial, undocumented, or manually operated |
| 3 | Implemented but not validated |
| 4 | Implemented and validated |
| 5 | Optimized, automated, monitored, and continuously improved |

## Cross-Provider Pillars

- Reliability: availability, resilience, failure-mode analysis, backup, restore, DR, capacity, health model.
- Security: identity, authorization, secrets, network protection, data protection, threat model, secure SDLC, incident response.
- Cost: cost model, budgets, utilization, scaling, lifecycle, waste reduction, chargeback/showback where relevant.
- Operational excellence: CI/CD, observability, runbooks, incident process, reversible changes, automation, feedback loops.
- Performance efficiency: resource selection, benchmarking, scalability, caching, network performance, data performance.
- Sustainability: right-sizing, efficient utilization, lifecycle, data retention, regional/service choices where relevant.

## Evidence Requirements

- Architecture diagrams.
- NFR catalog and quality scenarios.
- Test results or validation evidence.
- Operational dashboards or alert definitions.
- Backup/restore and DR test evidence.
- Security verification evidence.
- Cost estimate or actual cost data where available.
- Approved exceptions or risk acceptances.
