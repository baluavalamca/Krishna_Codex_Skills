# PMP Skill File: Requirements Traceability Matrix

## 1. Document Definition & Purpose

A grid that links product requirements from their origin to the deliverables that satisfy them. It ensures that every requirement adds business value by linking it to business objectives, and ensures that requirements approved in the scope statement are delivered at the end of the project.

---

## 2. PMP Process Context

- **Primary Timing:** Planning and Monitoring
- **Typical Process / Activity:** Collect Requirements / Validate Scope
- **Knowledge Area / Domain Lens:** Project Scope Management
- **Primary Output:** Requirements Traceability Matrix
- **Update Cadence:** Create when the artifact first becomes useful, then update whenever assumptions, scope, stakeholders, risk, delivery data, approvals, or governance decisions change.

Use this context for PMP study and for real-world tailoring. PMI's current guidance emphasizes value delivery, tailoring, predictive/adaptive/hybrid ways of working, and scenario-based judgment rather than mechanical document production.

---

## 3. Inputs Used to Create the Requirements Traceability Matrix

- Requirements Documentation
- Scope Statement
- WBS Dictionary
- Test Cases
- Acceptance Records
- Organizational process assets: templates, PMO standards, policies, lessons learned, historical data.
- Enterprise environmental factors: culture, governance, regulation, market conditions, tools, resource availability.
- Expert judgment from the sponsor, project manager, product owner, delivery leads, SMEs, PMO, finance, procurement, legal, risk, security, and impacted operations teams as applicable.

---

## 4. Roles and Responsibilities

* **Created by:** Business Analyst / Project Manager.
* **Updated by:** Project Team / QA Testers.
* **Used by:** PM and Client (to verify no requirement was dropped before final sign-off).

Production responsibility model:

- **Accountable Owner:** Project Manager unless governance assigns ownership to Sponsor, Product Owner, Procurement Manager, Quality Lead, or PMO.
- **Contributors:** Sponsor, delivery team, business owner, product owner, functional managers, SMEs, finance, procurement, legal, risk, quality, security, operations, vendors, and affected stakeholders as relevant.
- **Approver:** Match the artifact's control level. Baseline, funding, scope, vendor, or acceptance artifacts require sponsor/governance approval; working logs normally require project-manager control.
- **Users:** Project team, sponsor, steering committee, PMO, product team, vendor team, quality reviewers, auditors, and stakeholder groups who need the artifact to make decisions or execute work.
- **Maintenance Rule:** Assign one named owner, review cadence, update trigger, and version-control location.

---

## 5. Related Project Management Documents

- Requirements Documentation
- Scope Statement
- WBS Dictionary
- Test Cases
- Acceptance Records

The artifact must connect to the rest of the project control system. Avoid isolated documents that cannot be traced to scope, schedule, cost, risk, stakeholder, quality, procurement, or acceptance decisions.

---

## 6. Standard Structure / Format

1. **Requirement ID:** Unique identifier.
2. **Requirement Description:** What is requested.
3. **Source / Stakeholder:** Who asked for it.
4. **Business Need / Objective:** Why are we doing this? (Links back to Business Case).
5. **WBS Deliverable:** Where this is being built in the project plan.
6. **Test Case ID / Strategy:** How QA will verify it works.
7. **Current Status:** Not Started, In Progress, Tested, Accepted.

Production-grade formatting requirements:

- Include project name, artifact name, version, date, owner, approval status, and confidentiality level.
- Use tables where comparison, ownership, tracking, or auditability matters.
- Separate facts from assumptions, decisions, risks, issues, and open questions.
- Include acceptance criteria, thresholds, escalation rules, or review cadence when the artifact controls delivery.
- Keep the artifact short enough to be used, but detailed enough to defend decisions.

---

## 7. Control Logic and Usage Guidance

The Requirements Traceability Matrix should be used as a decision-support artifact, not as static paperwork.

- **Create it when:** the project reaches the first point where this artifact changes a decision, approval, execution step, or control.
- **Update it when:** scope, schedule, cost, quality, risk, stakeholder expectations, vendor conditions, assumptions, or approval status changes.
- **Escalate when:** the artifact reveals unresolved ownership, baseline impact, compliance risk, material variance, or a sponsor/governance decision need.
- **Archive when:** the project closes, transitions to operations, or the artifact is superseded by an approved version.

---

## 8. Agile / Hybrid Context

In Agile or Hybrid projects, keep this artifact as lightweight as the risk level allows, but do not remove the control purpose.

- Use product backlog items, information radiators, sprint reviews, roadmaps, and working agreements where they provide faster feedback.
- Keep formal approvals for funding, baselines, procurement, security or compliance reviewery evidence, security, release readiness, and stakeholder commitments.
- Update the artifact as learning emerges rather than treating the first version as final.

---

## 9. Confidentiality and Access-Control Guidance

Classify the artifact according to organizational policy. Keep public versions factual and professional. Restrict internal assumptions, estimates, vendor pricing, performance concerns, resource constraints, and sensitive stakeholder notes when disclosure could create delivery, legal, commercial, or relationship risk.

---

## 10. Best Practices and PMP Mindset

* **PMBOK 7 Alignment:** *Delivery and Measurement Performance Domains*.
* **Tip:** This is the ultimate defense against "Scope Creep." If a stakeholder asks for a feature that cannot be traced back to a business objective in the RTM, it should not be approved.

Additional production-grade rules:

- Tie the artifact to a real decision, control, or execution need.
- Record assumptions explicitly; do not hide uncertainty inside polished wording.
- Assign owners to actions, approvals, risks, issues, dependencies, and follow-ups.
- Keep dates, financial values, baselines, version numbers, and approval status current.
- Use objective evidence for RAG status, estimates, forecasts, and acceptance claims.
- Tailor detail to project risk: security-sensitive, data-sensitive, high-budget, vendor-heavy, integration-heavy, or baseline-controlled software projects need stronger traceability.

---

## 11. Common PMP Exam Traps

- **Trap:** Creating the Requirements Traceability Matrix once and never updating it.  
  **Correction:** Treat it as a living control artifact when project facts change.

- **Trap:** Filling a template mechanically without linking it to decisions.  
  **Correction:** Every section should support authorization, planning, monitoring, control, delivery, or closure.

- **Trap:** Confusing the artifact with a related document.  
  **Correction:** State what this document decides or records, and cross-reference other artifacts instead of duplicating them.

- **Trap:** Omitting ownership.  
  **Correction:** Assign an accountable owner and action owner where the artifact creates work.

- **Trap:** Treating Agile as "no documentation."  
  **Correction:** Agile uses fit-for-purpose documentation, feedback loops, and visible controls.

- **Trap:** Reporting optimistic status without evidence.  
  **Correction:** Use baseline, trend, acceptance, risk, issue, or delivery data to support claims.

---

## 12. Senior PM Review Checklist

Before using or approving the Requirements Traceability Matrix, verify:

- [ ] Purpose and decision use are clear.
- [ ] Project name, owner, date, version, and confidentiality level are present.
- [ ] Inputs and assumptions are traceable.
- [ ] Scope, schedule, cost, quality, risk, stakeholder, procurement, and governance impacts are considered where relevant.
- [ ] Owners and approvers are named.
- [ ] Acceptance criteria, success criteria, or control thresholds are defined where relevant.
- [ ] Sensitive data is access-controlled.
- [ ] Open actions have due dates.
- [ ] The artifact is consistent with the Project Charter and Project Management Plan.
- [ ] Agile, predictive, or hybrid tailoring is explicit.
- [ ] It can be explained to a sponsor, auditor, project team member, or PMP exam reviewer without contradiction.

---

## 13. Blank Template

| Req ID | Description | Source | Business Objective | WBS ID | Test Case | Status |
|---|---|---|---|---|---|---|
| RQ-01 | [System must support 10k concurrent users] | [CTO] | [Scale for holiday traffic] | [1.3.2 Server Upgrade] | [TC-004 Load Test] | [Tested] |

---

## 14. Mini Example

# Cloud CRM Modernization - Requirements Traceability Matrix

| Field | Example |
|---|---|
| Project Context | Replace legacy CRM with a cloud CRM before the annual sales kickoff. |
| Artifact Owner | Alex Morgan, Project Manager |
| Sponsor / Decision Authority | VP Sales Operations |
| Key Control Use | Supports scope, stakeholder, schedule, risk, quality, vendor, and readiness decisions relevant to Requirements Traceability Matrix. |
| Review Cadence | Weekly during planning and execution; immediately after approved changes or major risks/issues. |
| Evidence Sources | Charter, backlog/WBS, baseline plan, vendor inputs, stakeholder feedback, test results, financial tracker, and issue/risk logs. |

Example entry:

| Item | Filled Example |
|---|---|
| Summary | The Requirements Traceability Matrix records the current agreed approach for the CRM modernization and keeps leadership decisions traceable. |
| Owner Action | Project Manager updates it after each steering committee decision. |
| Quality Check | PMO reviews it for completeness, traceability, and consistency with approved baselines. |

---

## 15. Reusable PMP Study Prompt

Use this prompt to generate or study a Requirements Traceability Matrix for any scenario:

```text
Act as a Senior Project Manager and PMP coach.

Create a PMP-aligned Requirements Traceability Matrix for the following project:

Project Topic:
[Insert project topic]

Include:
1. Document purpose and project context
2. PMP process context
3. Inputs used
4. Roles and responsibilities
5. Related project management documents
6. Standard structure or table format
7. Predictive, Agile, and Hybrid tailoring guidance
8. Confidentiality or access-control considerations
9. Best practices and PMP mindset
10. Common PMP exam traps
11. Senior PM review checklist
12. A blank template
13. A filled mini example

Keep the output practical, traceable, PMP-aligned, and suitable for real-world project governance.
```

---

## 16. Quick Memory Hook

**Requirements Traceability Matrix = Purpose + Owner + Evidence + Update Trigger**

- **Purpose:** Why this artifact exists.
- **Owner:** Who maintains and controls it.
- **Evidence:** What facts support it.
- **Update Trigger:** What change requires revision.

Simple phrase:

> Keep the Requirements Traceability Matrix useful, current, traceable, and decision-ready.

---

## 17. Document Generation Rules

Use these rules when generating a blank template, filled example, real project document, or PMP study answer for this artifact.

### Generation Mode

**Requirement-to-delivery trace control.** The document must support an actual project decision, control, approval, learning loop, or exam concept.

### Ask Before Drafting

- Where did each requirement come from?
- Where is it built?
- How is it tested?
- Who accepts it?

If the user does not provide answers, make conservative assumptions and label them in an **Assumptions** section.

### Required Output Blocks

- Document header: project name, artifact name, version, date, owner, approver, confidentiality, status.
- Business context: objective, lifecycle approach, project phase, and decision need.
- Artifact body: use the structure in this reference, tailoring fields to the project scenario.
- Controls: owner, update trigger, review cadence, approval or escalation path.
- Traceability: link to related artifacts, source inputs, requirements, risks, changes, decisions, or acceptance evidence.
- Quality check: apply the Senior PM Review Checklist before finalizing.

### Must Include for Requirements Traceability Matrix

- requirement ID
- source
- business objective
- deliverable/story
- test case
- status
- owner
- acceptance

### Avoid

- requirements with no test path
- uncontrolled changes
- missing source stakeholder

### Output Modes

- **Blank template:** preserve fields, definitions, and instructions; do not fill fake data.
- **Filled example:** use realistic sample data, consistent dates, owners, budget/schedule logic, and traceable assumptions.
- **Real project artifact:** use the user's context, call out missing inputs, and mark placeholders clearly.
- **PMP study explanation:** include process context, exam traps, document comparisons, and a short memory hook.
- **Governance pack:** show dependencies between artifacts and include decision/approval checkpoints.

---

## 18. Artifact-Specific Quality Bar

A senior project manager should reject the Requirements Traceability Matrix if:

- It cannot answer the core decision questions listed above.
- It lacks a named owner, review cadence, or update trigger.
- It contains unverified claims, hidden assumptions, or unsupported estimates.
- It is not traceable to related artifacts or source inputs.
- It hides material impacts to scope, schedule, cost, quality, risk, stakeholders, procurement, compliance, operations, or benefits.
- It would not survive sponsor, PMO, audit, vendor, or team review.
