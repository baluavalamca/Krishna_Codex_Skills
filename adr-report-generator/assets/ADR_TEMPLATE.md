# ADR-[Number]: [Decision Title]

**Status:** Proposed | Accepted | Deprecated | Superseded  
**Date:** YYYY-MM-DD  
**Last Validated:** YYYY-MM-DD  
**Deciders:** [Names / Teams]  
**Stakeholders:** [Names / Teams]  
**Related ADRs:** [ADR links or "None"]  
**Review Date:** YYYY-MM-DD

## 1. Context

Describe the situation, problem, and background that require an architecture decision.

Include:
- Business need
- Technical problem
- Current system behavior
- Constraints
- Known pain points
- Functional requirements
- Non-functional requirements

## 2. Out of Scope

Define what this ADR does not decide. Keep this near the top so readers understand the boundaries before reviewing options.

Example:
- UI changes
- Detailed database schema
- Future analytics pipeline
- Full disaster recovery design

## 3. Scope

Define what this ADR covers.

Example:
- Messaging pattern between Order Service and Payment Service
- Technology choice for asynchronous communication
- Retry and failure handling approach

## 4. Decision Drivers

List the criteria that matter most for this decision. Where possible, express drivers as measurable fitness functions instead of broad labels.

Example:
- Reliability: [availability target, recovery target, error budget, retry requirement]
- Scalability: [expected peak load, growth target, throughput requirement]
- Security: [identity model, encryption requirement, audit requirement]
- Compliance: [SOC 2, HIPAA, PCI, GDPR, internal control, or other requirement]
- Cost: [budget limit, cost-per-transaction target, TCO limit]
- Latency: [p95/p99 target]
- Operational complexity: [support model, on-call impact, runbook requirement]
- Maintainability
- Team familiarity
- Vendor lock-in

## 5. Assumptions

List assumptions that influenced the decision.

Example:
- Expected traffic is below [X] requests/messages per day.
- Existing team has experience with [technology/platform].
- The system must support [availability target].
- The decision can be reviewed after [time period].

## 6. Options Considered

### Option A: [Option Name]

Description:
[Briefly describe the option.]

Pros:
- [Benefit]
- [Benefit]

Cons:
- [Drawback]
- [Drawback]

### Option B: [Option Name]

Description:
[Briefly describe the option.]

Pros:
- [Benefit]
- [Benefit]

Cons:
- [Drawback]
- [Drawback]

### Option C: [Option Name]

Description:
[Briefly describe the option.]

Pros:
- [Benefit]
- [Benefit]

Cons:
- [Drawback]
- [Drawback]

## 7. Trade-off Analysis

Compare the options against the decision drivers.

| Criteria | Option A | Option B | Option C |
|---|---|---|---|
| Reliability | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Scalability | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Security | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Cost | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Latency | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Complexity | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Operability | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Team Familiarity | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Migration Effort | Low / Medium / High | Low / Medium / High | Low / Medium / High |
| Vendor Lock-in | Low / Medium / High | Low / Medium / High | Low / Medium / High |

Summary:
[Explain the key trade-offs and why one option is preferred.]

Use this section for comparative reasoning. Use "Consequences" for long-term architectural effects and "Risks and Mitigations" for immediate implementation or delivery hazards.

## 8. Decision

State the selected decision clearly.

Example:
We will use [selected option] because [main reasons]. This decision supports [business/technical goal] while accepting [main trade-offs].

## 9. Consequences

Use this section for long-term architectural effects created by the decision.

### Positive Consequences

- [What becomes easier or better]
- [Improvement to reliability, scalability, cost, maintainability, etc.]

### Negative Consequences

- [What becomes harder]
- [New complexity, cost, operational burden, or risk]

### Neutral Consequences

- [Expected changes that are neither clearly positive nor negative]

## 10. Security and Compliance Impact

Describe the security and compliance implications.

Include:
- Authentication and authorization impact
- Data protection requirements
- Secrets management
- Network exposure
- Audit/logging requirements
- Regulatory or compliance concerns
- Required security reviews

## 11. Operational Impact

Describe how this decision affects operations.

Include:
- Monitoring
- Alerting
- Logging
- Incident response
- On-call impact
- Backup and recovery
- Capacity planning
- Support ownership
- Runbook updates

## 12. Cost Impact

Describe expected cost impact.

Include:
- Estimated 3-year total cost of ownership (TCO)
- Infrastructure cost
- License cost
- Development effort
- Operational support effort
- Cost scaling factors
- Cost optimization opportunities

## 13. Risks and Mitigations

Use this section for implementation, rollout, operational, or delivery hazards that require active mitigation.

| Risk | Impact | Likelihood | Mitigation | Owner |
|---|---|---|---|---|
| [Risk] | Low / Medium / High | Low / Medium / High | [Mitigation] | [Owner] |
| [Risk] | Low / Medium / High | Low / Medium / High | [Mitigation] | [Owner] |

## 14. Migration / Rollout Plan

Describe how the decision will be implemented.

Example:
1. Prepare development environment.
2. Implement proof of concept.
3. Validate security and performance.
4. Deploy to lower environment.
5. Run integration testing.
6. Deploy to production with monitoring enabled.
7. Confirm acceptance criteria.

## 15. Rollback Plan

Describe how to recover if the implementation causes issues.

Include:
- Rollback trigger conditions
- Technical rollback steps
- Data recovery steps, if applicable
- Point of no return (PONR): the stage after which rollback is no longer possible without data loss, customer impact, or manual remediation
- Owner responsible for rollback
- Communication plan

## 16. Acceptance Criteria

Define how the team will know the decision has been implemented successfully. Prefer automated, testable criteria linked to CI/CD checks, monitoring, load tests, security scans, or operational dashboards.

Example:
- [ ] Implementation deployed to production.
- [ ] Monitoring and alerts are configured.
- [ ] Security review is completed.
- [ ] Automated load test proves p95 latency below [target] at [load level].
- [ ] CI/CD pipeline validates required integration, security, and regression tests.
- [ ] Production dashboards, alerts, logs, traces, and runbook updates are live for the affected component.
- [ ] Failure scenarios are tested.
- [ ] Documentation and runbooks are updated.

## 17. Evidence Reviewed

List references, data, official documentation, benchmarks, logs, or research used to support the decision.

| Source | Link | Relevant Fact |
|---|---|---|
| [Source name] | [URL] | [Fact used in the decision] |
| [Source name] | [URL] | [Fact used in the decision] |

## 18. Action Items

| Item | Owner | Due Date | Status |
|---|---|---|---|
| [Action item] | [Owner] | YYYY-MM-DD | Not Started / In Progress / Done |
| [Action item] | [Owner] | YYYY-MM-DD | Not Started / In Progress / Done |

## 19. Open Questions

List unresolved questions that need follow-up.

- [Question]
- [Question]

## 20. Glossary

Define important terms used in this ADR.

| Term | Meaning |
|---|---|
| [Term] | [Definition] |
| [Term] | [Definition] |

## 21. Architecture Diagram

Add a diagram if the decision affects system structure, data flow, deployment, integration, or runtime behavior. For most full ADRs, include a C4 Container-level diagram because it usually shows the right architectural boundary without becoming too abstract or too detailed.

Use other C4 levels when they fit the decision better:
- System Context
- Container, default for most full ADRs
- Component
- Code, only when lower-level detail is necessary

```mermaid
flowchart LR
    A["Component A"] --> B["Component B"]
    B --> C["Component C"]
```
