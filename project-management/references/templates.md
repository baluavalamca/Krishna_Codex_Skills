# Project Management Templates

Use these templates when the user asks for detailed artifacts. Keep outputs concise unless the user asks for full detail.

## Project Charter

```markdown
# Project Charter: [Project Name]

## Business Need
[Why this project exists and what outcome it supports.]

## Objectives and Success Metrics
| Objective | Metric | Target | Owner |
|---|---:|---:|---|

## Scope
### In Scope
- [Deliverable or capability]

### Out of Scope
- [Explicit exclusion]

## Stakeholders
| Stakeholder | Role | Interest | Engagement Need |
|---|---|---|---|

## Constraints and Assumptions
| Type | Item | Validation Needed |
|---|---|---|

## Governance
| Decision Area | Approver | Cadence | Escalation Path |
|---|---|---|---|

## Approval
Sponsor: [Name]  
Delivery Owner: [Name]  
Date: [Date]
```

## WBS / Delivery Plan

```markdown
| ID | Workstream | Deliverable | Task | Owner | Start | Finish | Dependency | Acceptance Criteria | Status |
|---|---|---|---|---|---|---|---|---|---|
```

## RAID Log

```markdown
| ID | Type | Description | Impact | Owner | Response / Next Action | Due Date | Status |
|---|---|---|---|---|---|---|---|
| R-01 | Risk | [May happen] | [Impact if it occurs] | [Owner] | [Avoid/Mitigate/Transfer/Accept] | [Date] | Open |
| I-01 | Issue | [Happening now] | [Current impact] | [Owner] | [Next action] | [Date] | Open |
| A-01 | Assumption | [Assumed true] | [Impact if false] | [Owner] | [Validation action] | [Date] | Open |
| D-01 | Dependency | [External dependency] | [Impact if late] | [Owner] | [Follow-up action] | [Date] | Open |
```

## RACI

```markdown
| Deliverable / Decision | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|
```

## Communication Plan

```markdown
| Audience | Information Need | Format | Cadence | Owner | Escalation Trigger |
|---|---|---|---|---|---|
```

## Sprint Plan

```markdown
# Sprint [N] Plan: [Date Range]

## Sprint Goal
[One measurable goal.]

## Capacity
| Input | Value |
|---|---:|
| Team members | [Count] |
| Sprint length | [Days] |
| Gross capacity | [Hours/points] |
| Planned capacity | [70-80% of gross] |
| Buffer | [Defects/support/discovery] |

## Selected Work
| ID | Story / Task | Value | Estimate | Owner | Dependency | Acceptance Criteria |
|---|---|---|---:|---|---|---|

## Definition of Ready
- Requirement understood
- Acceptance criteria clear
- Dependencies identified
- Test approach known

## Definition of Done
- Built and reviewed
- Tests pass
- Documentation updated
- Accepted by product owner or delegated approver

## Sprint Risks
| Risk | Trigger | Mitigation | Owner |
|---|---|---|---|
```

## Status Report

```markdown
# Project Status Report: [Project] - [Date]

## Executive Summary
Status: Green / Yellow / Red  
Overall narrative: [2-4 sentences]

## Progress
| Area | Planned | Actual | Variance | Notes |
|---|---:|---:|---:|---|

## Milestones
| Milestone | Baseline Date | Forecast Date | Status | Owner |
|---|---|---|---|---|

## Budget
| Metric | Value | Notes |
|---|---:|---|
| Budget | [Amount] | |
| Actual spend | [Amount] | |
| Forecast at completion | [Amount] | |
| Variance | [Amount/%] | |

## Top Risks / Issues
| ID | Type | Description | Impact | Owner | Next Action |
|---|---|---|---|---|---|

## Decisions Needed
| Decision | Needed By | Owner | Recommendation |
|---|---|---|---|

## Next Period Focus
- [Focus item]
```

## Change Request

```markdown
# Change Request: [ID]

## Request
Requested by: [Name]  
Date: [Date]  
Description: [Change]

## Justification
[Why it is needed.]

## Impact Analysis
| Area | Impact |
|---|---|
| Scope | |
| Schedule | |
| Budget | |
| Resources | |
| Quality | |
| Risk | |
| Benefits | |

## Recommendation
Approve / Reject / Defer: [Reason]

## Approval
Sponsor: [Name]  
Product Owner: [Name]  
Delivery Owner: [Name]
```

## Closure Report

```markdown
# Project Closure Report: [Project]

## Outcome Summary
| Metric | Target | Actual | Result |
|---|---:|---:|---|

## Deliverable Acceptance
| Deliverable | Approver | Accepted Date | Notes |
|---|---|---|---|

## Financial Closure
Budget: [Amount]  
Actual: [Amount]  
Variance: [Amount/%]

## Operational Handover
- Support owner:
- Runbooks:
- Monitoring:
- Known issues:

## Lessons Learned
| What Worked | What Did Not | Improvement |
|---|---|---|

## Archive Location
[Repository, document library, or system of record]
```
