# PMP Document Generation Guide

Use this guide when creating a real IT software project document, a blank template, a filled sample, a PMP study artifact, or a multi-document software governance pack.

## Generation Order for Document Packs

1. Business Case: justify software investment, build/buy/SaaS options, benefits, risk, and operating impact.
2. Project Charter: authorize the software project, sponsor commitment, PM authority, product ownership, and funding guardrails.
3. Stakeholder Register: identify sponsors, product owners, engineering, QA, DevOps, security, data, operations, support, vendors, and impacted users.
4. Scope and Requirements: scope statement, WBS dictionary, RTM, product backlog, user stories, NFRs, architecture decisions, and acceptance criteria.
5. Integrated Plan: project management plan, communications, quality, estimates, schedule/cost baselines, release plan, environment plan, and dependency controls.
6. Delivery Controls: risk register, issue log, change request form, change log, status report, EVA/forecast report, defect log, release readiness, and cutover controls.
7. Agile Controls: team charter, roadmap, release plan, sprint retrospective, burndown/burnup report, Definition of Ready, Definition of Done, and flow metrics.
8. Vendor / Procurement: SOW/TOR, RFI/RFP/RFQ, vendor evaluation, license/SaaS assumptions, integration obligations, and vendor risk inputs.
9. Closure / Transition: acceptance, final report, handover, runbooks, support readiness, lessons learned, benefits transition, and post-release monitoring.

## Senior PM Discovery Checklist

Extract or infer:

- Business outcome and measurable success criteria.
- Sponsor, PM, product owner, engineering lead, QA lead, DevOps/SRE, security, architecture, data owner, approvers, impacted users, vendors, and support teams.
- Delivery approach: predictive, agile, hybrid, or recovery.
- Current phase: pre-initiation, initiating, planning, executing, monitoring/controlling, closing.
- Scope boundaries, explicit exclusions, key software deliverables, nonfunctional requirements, and acceptance criteria.
- Timeline, budget, resource, vendor, procurement, compliance, data, security, environment, release, and quality constraints.
- Existing baselines, open changes, risks, issues, assumptions, dependencies, and decisions.
- Required output type: Markdown, DOCX, XLSX, CSV, PPTX, executive summary, or study guide.

If inputs are missing, do not stall unless the missing answer changes the document materially. State assumptions and continue.

## Customer and Proposal Intake Workflow

When the user provides customer requirements, proposal documents, SOWs, discovery notes, architecture files, emails, or meeting notes:

1. Inventory the provided files and state which documents were used.
2. Extract business goals, customer pain points, expected benefits, success measures, constraints, assumptions, exclusions, and acceptance criteria.
3. Extract selected technologies, platforms, SaaS tools, APIs, data stores, cloud services, environments, vendors, and integration points.
4. Identify stakeholders: sponsor, customer product owner, delivery owner, engineering, QA, DevOps/SRE, security, data, operations, support, vendor, and approvers.
5. Identify delivery model: Agile, Scrum, Kanban, Waterfall, Hybrid, fixed-bid, time-and-materials, discovery, migration, modernization, integration, or managed service transition.
6. Map customer needs to the selected template and explain any assumptions that materially affect the document.
7. If customer files conflict, preserve the conflict as an issue, decision, risk, or assumption instead of silently choosing one.

## Customer Output Contract

Use this contract for every customer-facing artifact, proposal-to-delivery pack, technology-heavy artifact, or formal file deliverable.

Every output must include or clearly account for:

| Contract Item | Required Treatment |
|---|---|
| Source Inputs | List customer files, proposal sections, meeting notes, links, or "No customer source provided". |
| Business Understanding | Summarize the customer's objective, pain point, expected value, and measurable success criteria. |
| Selected Template / Pack | Name the artifact or pack selected and why it fits the request. |
| Assumptions | State any inferred scope, timeline, budget, technology, stakeholder, quality, or delivery assumptions. |
| Open Questions | List only questions that affect scope, cost, timeline, risk, acceptance, security, compliance, or release. |
| Traceability | Connect requirements, decisions, risks, dependencies, acceptance criteria, and source inputs. |
| Research Manifest Status | Include the manifest when required, or state why it is not required for the artifact. |
| Quality Score | Score major deliverables with the rubric in this guide and state whether gaps remain. |
| Senior PM QA | Confirm that the artifact-specific quality bar and final QA gate were applied. |

Do not present unsupported assumptions as facts. If a claim affects project scope, cost, timeline, security, compliance, vendor dependency, architecture, integration, release, or support, it needs either a source, a stated assumption, or an open question.

## Compliance Discovery Gate

Use this gate when software project documents involve customer data, security controls, payment, identity, healthcare data, financial data, HR data, regulated users, audit commitments, accessibility, cross-border data, AI, vendor/SaaS services, or contractual compliance obligations.

1. Identify whether compliance is relevant to the software project. Do not add irrelevant regulations.
2. Extract compliance obligations from customer documents, SOW, security questionnaire, data-processing agreement, vendor docs, architecture notes, and official sources.
3. Classify the compliance area: privacy, security, data residency, retention, audit logging, accessibility, financial controls, payment, healthcare data, AI governance, intellectual property, open-source licensing, records management, procurement, or contractual SLA.
4. Convert each obligation into requirements, risks, acceptance criteria, test evidence, release gates, operational controls, owner assignments, or open decisions.
5. If compliance cannot be confirmed, mark it as an assumption or open question and avoid saying the project is compliant.

## Technology and Integration Research Gate

Use this gate before drafting when the project depends on a selected platform, API, SaaS product, cloud service, package, framework, data product, security service, automation tool, or third-party integration.

1. Prefer official vendor/product documentation, API references, security docs, pricing/limits docs, release notes, and support lifecycle docs.
2. Research only the technologies relevant to the requested artifact and customer requirement.
3. Capture the integration facts that affect project management:
   - authentication and authorization model
   - API endpoints, events, webhooks, SDKs, connectors, batch jobs, files, or message queues
   - data flow, data ownership, PII/sensitive data, retention, backup, and audit needs
   - permissions, roles, tenant/account setup, secrets, certificates, and network access
   - rate limits, quotas, SLAs, licensing, cost drivers, and vendor support boundaries
   - environments, CI/CD, deployment model, rollback, migration, cutover, and monitoring
   - test strategy: unit, integration, contract, performance, security, UAT, regression, and production verification
   - risks, dependencies, assumptions, open decisions, and acceptance criteria
4. Convert research into PM artifacts: risks, assumptions, dependencies, WBS/backlog items, estimates, acceptance criteria, release readiness, cutover, support, and stakeholder communications.
5. Include a research manifest for technology-heavy, integration-heavy, vendor-specific, compliance-sensitive, pricing/limit-sensitive, security-sensitive, or current-source-dependent outputs. If research is blocked, state the blocker and convert unsupported facts into assumptions or open questions.

## Customer Scenario Patterns

Use these patterns to shape examples and document packs. Tailor names, dates, systems, and constraints to the customer.

| Scenario | Typical Inputs | Recommended Artifacts |
|---|---|---|
| CRM or SaaS integration | Proposal, current CRM notes, API docs, data mapping, security constraints | Business Case, Project Charter, Stakeholder Register, RTM, Integration Risk Register, Project Roadmap, Release Readiness, Cutover Plan |
| AI chatbot or automation implementation | Use cases, knowledge sources, channels, compliance needs, model/provider docs | Charter, Product Backlog, Requirements Management Plan, Risk Register, Test/UAT Plan, Training Plan, Support Handover, Benefits Register |
| Cloud migration or modernization | Application inventory, target cloud, migration waves, architecture docs | Business Case, Scope Baseline, WBS Dictionary, Dependency Log, Risk Register, Schedule Baseline, Cutover Plan, Operational Readiness |
| Payment or identity integration | Provider docs, auth model, security controls, PCI/PII assumptions, test accounts | SOW/TOR, RTM, Risk Register, Compliance Register, Test/UAT Plan, Release Readiness, Go-Live Plan, Support Runbook/Handover |
| Agile product delivery | Product vision, roadmap, epics, team capacity, sprint cadence | Product Backlog, Story Points, Sprint Backlog, DoR, DoD, Agile Metrics Dashboard, Sprint Review, Retrospective |
| Vendor/SaaS selection | RFP, vendor responses, licensing, support model, integration needs | Procurement Bid Documents, Vendor Evaluation Matrix, Risk Register, Decision Log, Cost Baseline, Implementation Roadmap |

## Sample Customer Validation Scenarios

Use [references/sample-scenarios.md](references/sample-scenarios.md) to test whether the skill follows the intake workflow, research gate, compliance gate, output contract, and artifact routing on realistic customer requests.

## Document Pack Recipes

When the user asks for a full document set, generate only the useful pack, not every artifact.

### Proposal-to-Delivery Starter Pack

Use for early customer proposals or discovery outputs:

1. Business Case
2. Project Charter
3. Stakeholder Register
4. Scope Statement
5. High-level Roadmap
6. RAID Log
7. Assumption Log
8. Initial Risk Register

### Integration Delivery Pack

Use when APIs, SaaS, cloud services, platforms, or third-party systems are selected:

1. Requirements Traceability Matrix
2. WBS Dictionary or Product Backlog
3. Dependency Log
4. Risk Register
5. Issue Tracker
6. Test / UAT Plan
7. Release Readiness Checklist
8. Go-Live / Cutover Plan
9. Handover / Transition Plan

### Agile Execution Pack

Use when the customer wants Scrum, Kanban, or hybrid Agile delivery:

1. Product Backlog and User Stories
2. Definition of Ready
3. Definition of Done
4. Sprint Backlog or Kanban Board
5. Daily Standup Template
6. Sprint Review / Demo Plan
7. Sprint Retrospective
8. Agile Metrics Dashboard

### Executive Governance Pack

Use for sponsor, steering committee, PMO, or customer leadership review:

1. Project Status Report
2. Project Roadmap
3. Milestone List
4. Decision Log
5. Risk Register top risks
6. Issue Log top blockers
7. Forecast Report
8. Benefits / KPI Register

## Research Manifest

For technology-heavy outputs, integration-heavy outputs, vendor/SaaS outputs, compliance-sensitive outputs, current PMI/exam claims, pricing/limit claims, or security-sensitive outputs, include or maintain a research manifest. For simple blank templates, study notes, or user-provided content with no current/vendor-specific claim, state that a manifest is not required.

| Field | Rule |
|---|---|
| Source Title | Official doc or trusted source title. |
| Publisher / Vendor | Vendor, standards body, or source organization. |
| URL | Link to source when available. |
| Date Checked | Current date when researched. |
| Technology / Domain | API, auth, data, security, deployment, limits, support, pricing, etc. |
| Key Fact | Short factual summary that affects the project. |
| Artifact Impact | Risk, requirement, dependency, estimate, acceptance criterion, test, release, support, or communication impact. |
| Confidence | High for official docs; Medium for vendor blogs; Low for third-party summaries. |

Do not invent source-backed claims. If research was not possible, mark the item as an assumption or open question.

Mandatory manifest triggers:

- Customer selected a technology, platform, API, cloud service, SaaS product, integration, AI model/provider, payment provider, identity provider, data product, security tool, automation tool, or vendor.
- The artifact includes current service limits, pricing drivers, support lifecycle, SLA, licensing, authentication, API/webhook behavior, security control, compliance obligation, or release-note-dependent information.
- The user asks for evidence, source-backed recommendations, or current PMP/PMI alignment.

## Quality Scoring Rubric

Score major customer deliverables before finalizing. Use 0, 1, or 2 for each dimension.

| Dimension | 0 | 1 | 2 |
|---|---|---|---|
| Business Alignment | Goal unclear | Goal stated but weakly measured | Clear business outcome and measurable success criteria |
| Customer Context | Generic | Partially tailored | Uses customer docs, constraints, stakeholders, and proposal context |
| Template Completeness | Missing key fields | Mostly complete | Complete with owner, approver, status, cadence, update trigger |
| Software Delivery Fit | Generic PM wording | Some software terms | Covers architecture, backlog/WBS, QA, DevOps, release, support |
| Integration Coverage | Missing | Mentions integrations | Covers auth, APIs/events, data, permissions, limits, environments, testing |
| Risk and Assumption Quality | Vague | Some owners/actions | Clear owners, triggers, responses, assumptions, dependencies |
| Evidence and Traceability | Unsupported | Some traceability | Links to inputs, decisions, requirements, research, and acceptance evidence |
| Executive Usability | Too detailed or unclear | Usable with edits | Decision-ready for sponsor/customer/PMO |

Target score:

- 14-16: production-ready
- 10-13: usable draft with stated gaps
- below 10: needs rework before delivery

## File Output Guidance

- **DOCX:** Use for customer-facing plans, charters, SOW support docs, governance plans, closure reports, and formal sign-off. Include a cover header, version table, approval table, assumptions, and appendix/source notes when relevant.
- **XLSX:** Use for registers, logs, matrices, backlogs, estimates, RACI, RTM, RAID, vendor evaluation, risk scoring, and benefits/KPI tracking. Use one sheet per artifact or separate tabs for Summary, Data, Scoring, and Lookup values.
- **PPTX:** Use for executive summaries, roadmap, steering committee, status, release readiness, cutover overview, benefits, and decisions needed. Keep slides decision-oriented with clear RAG, timeline, risks, and asks.
- **Markdown:** Use for working drafts, quick reviews, study outputs, and source-controlled project documentation.
- **CSV:** Use when the user needs import-ready tracker rows for Jira, spreadsheets, or PM tools.

For formal files, include a short generation note listing source inputs, assumptions, and open questions unless the user asks for a clean client-ready version only.

## Generated Output Validation

For important Markdown outputs, run or mentally apply the generated-output validator:

```powershell
node scripts/validate_generated_output.mjs --customer-facing path\to\artifact.md
node scripts/validate_generated_output.mjs --tech-heavy path\to\integration-pack.md
```

Use `--customer-facing` when the output is based on customer files, proposals, SOWs, executive needs, or formal approval. Use `--tech-heavy` when the output depends on selected technologies, APIs, SaaS products, cloud services, security controls, compliance, vendor limits, or integrations. For DOCX/XLSX/PPTX outputs, apply the same contract before exporting and keep the validation evidence in the generation note or working Markdown.

## Universal Document Header

Every production artifact should include:

| Field | Rule |
|---|---|
| Project Name | Use the user's project name or a clear placeholder. |
| Artifact Name | Match the artifact being generated. |
| Version | Use v0.1 draft, v1.0 approved, or the user-provided version. |
| Date | Use the current date when creating a new artifact unless the user gives another date. |
| Owner | Name the accountable maintainer. |
| Approver | Name the approval authority or mark "Not required" for working logs. |
| Status | Draft, In Review, Approved, Superseded, or Archived. |
| Confidentiality | Public, Internal, Restricted, Confidential, or user-provided label. |
| Review Cadence | Weekly, sprintly, monthly, phase gate, event-triggered, or closure-only. |
| Update Trigger | Define the events that require revision. |

## Structure Rules

- Start with the software delivery purpose and decision need.
- Separate facts, assumptions, risks, issues, dependencies, decisions, and actions.
- Use tables for ownership, tracking, comparisons, scoring, approvals, estimates, and traceability.
- Include acceptance criteria for deliverables and exit criteria for phase/project gates.
- Include escalation thresholds where delay, cost, quality, risk, stakeholder, security, data, release, dependency, or compliance impact matters.
- Use neutral, professional wording for sensitive stakeholder, vendor, team, or performance information.
- Avoid fake certainty. Use ranges, confidence levels, and assumption labels where information is incomplete.

## Evidence Rules

- Financial values need source, method, assumption, range, and confidence.
- Schedule dates need dependency, approval, engineering capacity, environment availability, vendor lead time, and release-window assumptions.
- RAG status needs evidence: baseline variance, blocked work, risk exposure, defect trend, build/release health, milestone health, or decision delay.
- Risk scores need probability, impact, proximity/trigger, owner, and response.
- Requirements need source, priority, acceptance/test path, NFR impact, and change status.
- Procurement recommendations need disclosed evaluation criteria and conflict-of-interest awareness.

## Tailoring Rules

- Predictive projects need stronger baselines, phase gates, formal approvals, and change control.
- Agile projects need lightweight artifacts, backlog traceability, frequent feedback, Definition of Ready, Definition of Done, and visible flow metrics.
- Hybrid projects need both: governance milestones plus iterative delivery controls.
- Security-sensitive, data-sensitive, integration-heavy, vendor-heavy, high-budget, release-critical, or baseline-controlled software projects need stronger documentation and audit traceability.

## Output Format Rules

- **Markdown:** use clear headings and tables; best for study guides and quick artifacts.
- **DOCX:** use when the artifact needs formal review, approval, or distribution.
- **XLSX/CSV:** use for registers, logs, RTMs, estimates, scorecards, and trackers.
- **PPTX:** use for executive status, steering committee, product roadmap, release readiness, and closure summaries.
- **Multi-file pack:** include an index, generation assumptions, and cross-artifact traceability.

## Final Senior PM QA

Before finalizing, verify:

- Purpose, owner, approver, status, version, confidentiality, review cadence, and update trigger are present.
- Customer Output Contract is complete for customer-facing outputs.
- Research Manifest and Compliance Discovery Gate are complete when triggered, or blockers are stated as assumptions/open questions.
- Generated-output validation was run or manually applied for formal customer deliverables.
- The artifact answers the decision questions for its type.
- No major stakeholder, scope, schedule, cost, quality, risk, procurement, compliance, security, data, architecture, release, operations, support, or benefits impact is hidden.
- Every action has an owner and due date.
- Every estimate or status claim has evidence or a stated assumption.
- Related artifacts are cross-referenced instead of duplicated inconsistently.
- The artifact is useful to the sponsor, PM, team, PMO, auditor, vendor, or PMP learner.
