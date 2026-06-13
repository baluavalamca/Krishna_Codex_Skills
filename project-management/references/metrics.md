# Project Metrics and Health Rules

Use these metrics when the user asks for status, recovery, budget, schedule, or executive reporting.

## Status Colors

Use evidence, not optimism.

| Status | Use When |
|---|---|
| Green | Milestones, budget, scope, quality, and risks are within agreed tolerance. |
| Yellow | One or more tolerances are threatened but recoverable with management action. |
| Red | A committed milestone, budget, scope, quality target, or business outcome is likely to miss without sponsor intervention. |

## Common Tolerances

If the user provides no thresholds, use these defaults and label them as assumptions:

| Area | Green | Yellow | Red |
|---|---:|---:|---:|
| Schedule variance | 0-5% slip | 6-10% slip | >10% slip |
| Budget variance | 0-5% over | 6-10% over | >10% over |
| Scope change | Approved and funded | Unapproved but manageable | Unapproved and threatens outcome |
| Critical risks | None unmitigated | 1 active high risk | Critical risk without owner/action |
| Quality | Defects within tolerance | Defects rising | Release/blocking defects unresolved |

## Earned Value

Use only when planned value, earned value, and actual cost are available.

- Schedule variance: `SV = EV - PV`
- Cost variance: `CV = EV - AC`
- Schedule performance index: `SPI = EV / PV`
- Cost performance index: `CPI = EV / AC`
- Estimate at completion: `EAC = BAC / CPI` when current cost performance is expected to continue
- Estimate to complete: `ETC = EAC - AC`
- Variance at completion: `VAC = BAC - EAC`

Interpretation:

- `SPI < 1.0`: behind schedule.
- `CPI < 1.0`: over budget.
- `SPI` or `CPI` below `0.9`: likely yellow or red depending on recovery plan.

## Agile Metrics

- Velocity: completed points per sprint; use trend, not one sprint.
- Throughput: completed work items per period.
- Cycle time: start-to-done elapsed time.
- Spillover rate: work committed but not completed in sprint.
- Blocked time: time work sits blocked.
- Defect escape rate: defects found after acceptance or release.

Health signals:

- Velocity volatility above 25% for three sprints suggests planning instability.
- Repeated spillover suggests overcommitment, dependency problems, or unclear readiness.
- High blocked time means dependency management needs escalation.

## Capacity Planning

Use gross capacity only as a starting point.

Recommended planning capacity:

- Stable product team: 75-80% of gross capacity.
- New team or unclear scope: 60-70%.
- Incident-heavy or support-heavy team: 50-65%.
- Fixed-date executive project: reserve explicit contingency for approvals, defects, and rework.

Include PTO, holidays, onboarding, support rotation, ceremonies, stakeholder reviews, and context switching.

## Risk Scoring

Default score: `Likelihood (1-5) x Impact (1-5)`.

| Score | Priority | Handling |
|---:|---|---|
| 20-25 | Critical | Immediate action and sponsor escalation. |
| 15-19 | High | Active mitigation and weekly review. |
| 8-14 | Medium | Mitigation or contingency plan, monitor regularly. |
| 1-7 | Low | Monitor, accept, or close if obsolete. |

Response types:

- Avoid: change plan to remove the risk.
- Mitigate: reduce likelihood or impact.
- Transfer: shift impact to vendor, insurance, contract, or another owner.
- Accept: acknowledge and monitor.
- Exploit/enhance/share: use for positive risks/opportunities.

## Recovery Planning

When a project is red or trending red:

1. Freeze noncritical scope changes.
2. Reconfirm business outcome and must-have deliverables.
3. Build a fact base: current plan, actuals, blockers, defects, decisions, and constraints.
4. Separate recoverable variance from impossible commitments.
5. Create options: reduce scope, add capacity, change date, change quality bar, parallelize work, or renegotiate dependencies.
6. Show trade-offs to sponsor with recommendation and decision deadline.
7. Re-baseline only after sponsor approval.
