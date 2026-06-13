---
name: project-management
description: Plan, control, report, recover, and close projects with PMP-grade rigor across Agile, Waterfall, Hybrid, technical delivery, migrations, product launches, enterprise programs, sprint planning, RAID management, stakeholder reporting, resource planning, budget tracking, change control, governance checkpoints, retrospectives, and executive status communication. Use when the user asks for a project plan, sprint plan, WBS, roadmap, Gantt-style timeline, RAID log, risk register, RACI, communication plan, project charter, status report, recovery plan, project governance model, change request analysis, or project closure report.
---

# Project Management

Use this skill to produce practical project-management artifacts and delivery controls. Operate like a senior PMP/program manager: clarify outcomes, expose assumptions, make trade-offs explicit, and create artifacts that can be used by sponsors, delivery teams, and stakeholders.

## Operating Principles

- Lead with business outcome, constraints, and decision needs before listing tasks.
- Use the minimum viable process for the project risk level; avoid ceremony without control value.
- Separate facts, assumptions, risks, issues, dependencies, and decisions.
- Maintain delivery realism: capacity, dependencies, approval latency, quality gates, procurement, compliance, and stakeholder availability affect schedule.
- Prefer explicit ownership: every deliverable, risk, issue, dependency, and decision needs an owner and next action.
- Avoid false precision. Use ranges or confidence levels when inputs are incomplete.
- For technology-, vendor-, compliance-, legal-, or regulation-dependent plans, verify current official or primary sources before making claims about capabilities, timelines, rules, service limits, or required controls.

## Discovery First

Before producing a plan, extract or infer:

- Objective and measurable success criteria.
- Scope boundaries and explicit exclusions.
- Sponsor, product owner, delivery owner, approvers, impacted teams, and users.
- Timeline, budget, staffing, tools, vendor, compliance, and quality constraints.
- Delivery methodology: Agile, Waterfall, Hybrid, or recovery/turnaround.
- Current status if the project is already running.
- Required artifact format: chat response, DOCX, spreadsheet, slide deck, CSV, Jira-style backlog, or table.

If information is missing, make reasonable assumptions and label them. Ask questions only when the missing input would materially change the plan or create delivery risk.

## Methodology Routing

- Use Agile when requirements are evolving, customer feedback is frequent, and incremental releases are valuable.
- Use Waterfall when scope is stable, approvals are gated, regulatory documentation is heavy, or contract milestones are fixed.
- Use Hybrid when governance or funding is milestone-based but delivery work can be iterative.
- Use Recovery mode when the user asks to rescue, re-baseline, unblock, or diagnose a troubled project.

## Core Workflow

1. Define charter: business case, objectives, scope, exclusions, success metrics, sponsor, stakeholders, constraints, assumptions, and approval path.
2. Build WBS/backlog: decompose deliverables into work packages or epics/features/stories with acceptance criteria.
3. Sequence work: identify dependencies, critical path, milestones, release points, lead times, and decision gates.
4. Plan resources: define roles, capacity, utilization, skill gaps, backup owners, and single points of failure.
5. Estimate budget: labor, tools, infrastructure, vendor/procurement, contingency, run cost, and change budget.
6. Create RAID controls: risks, assumptions, issues, dependencies, owners, response plans, triggers, and escalation.
7. Define governance: RACI/DACI, decision log, change control, quality gates, reporting cadence, and escalation thresholds.
8. Execute and monitor: track schedule, scope, cost, quality, risk, blockers, decisions, and stakeholder sentiment.
9. Report status: communicate executive summary, progress, milestone health, budget, risks, decisions needed, and next focus.
10. Close or transition: verify acceptance, handover operations, archive artifacts, capture lessons learned, and release resources.

## Planning Standards

- Keep planned utilization around 70-80 percent for delivery resources. Treat sustained 90 percent or higher as a risk.
- Include contingency explicitly. Use higher contingency for new vendors, unclear scope, compliance uncertainty, or external dependencies.
- Mark each deliverable with acceptance criteria and an approver.
- Track risks and issues separately: risks may happen; issues are happening now.
- Track dependencies separately from tasks: dependencies need an owner outside or across the delivery team.
- Use change control for scope, schedule, budget, quality, risk, or benefit changes.
- Include a communication plan by audience: sponsor, steering committee, delivery team, impacted users, support/operations, and external vendors.

## Risk and Issue Handling

Use a 1-5 likelihood x 1-5 impact score unless the user provides another scale.

- Critical 20-25: immediate mitigation and sponsor escalation.
- High 15-19: active mitigation and weekly review.
- Medium 8-14: mitigation or contingency plan with regular monitoring.
- Low 1-7: monitor, accept, or park with trigger.

For each risk, specify response type: avoid, mitigate, transfer, accept, or exploit/enhance for opportunities.

For each issue, specify impact, owner, next action, due date, escalation path, and decision needed.

## Agile Delivery Guidance

- For sprint planning, include sprint goal, capacity, velocity assumptions, selected stories, dependencies, Definition of Ready, Definition of Done, risks, and ceremonies.
- Do not fill a sprint to 100 percent. Reserve capacity for defects, review, incidents, and discovery.
- If velocity is unknown, use conservative capacity-based planning and mark velocity as an assumption.
- For release planning, group work into MVP, next release, and later backlog. Tie features to measurable outcomes.
- Track spillover and blocked work as signals for dependency or estimation improvement, not as individual failure.

## Waterfall and Hybrid Guidance

- For Waterfall plans, include phase gates, entry/exit criteria, approval owners, baselines, change control, and documentation deliverables.
- For Hybrid plans, separate governance milestones from iterative delivery increments.
- Use stage-gate reviews for funding, architecture, security, procurement, UAT, go-live, and operational readiness.

## Artifact Delivery

If the user asks for a file deliverable, create the file. Use the relevant artifact skill when available:

- DOCX or Word: use the Documents skill and render/inspect before delivery.
- XLSX or spreadsheet: use the Spreadsheets skill for trackers, budgets, RAID logs, and timelines.
- PPTX or presentation: use the Presentations skill for steering committee or executive decks.

Use [references/templates.md](references/templates.md) when detailed templates are needed. Use [references/metrics.md](references/metrics.md) when calculating project health, budget, schedule, or earned value indicators.

## Final QA Gate

Before delivering, check:

- Outcome, scope, assumptions, exclusions, and success metrics are explicit.
- Every major workstream has an owner and acceptance criteria.
- Timeline accounts for dependencies, approvals, testing, deployment, and transition.
- RAID items have owners and next actions.
- Budget includes contingency or states why it is excluded.
- Governance and communication cadence match project risk.
- Status is defensible: green/yellow/red must match evidence.
- Any current-source claims were verified when the topic is unstable or high-stakes.
