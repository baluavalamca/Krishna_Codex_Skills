# PMP Project Artifacts User Guide

This guide explains how to use the `pmp-project-artifacts` skill to generate IT software project management documents from customer requirements, proposal files, selected templates, and technology choices.

## What This Skill Does

Use this skill when you need PMP-aligned IT software project management artifacts for software delivery, Agile/Scrum/Kanban execution, software PMO controls, vendor/SaaS work, technology integration, release readiness, cutover, transition, or PMP study.

It can generate:

- Single artifacts such as Project Charter, Stakeholder Register, Risk Register, Issue Log, RTM, Project Status Report, SOW, Release Readiness Checklist, or Go-Live / Cutover Plan.
- Document packs such as Proposal-to-Delivery Starter Pack, Integration Delivery Pack, Agile Execution Pack, or Executive Governance Pack.
- Blank templates, filled examples, study explanations, or customer-ready documents.
- Markdown, DOCX, XLSX, CSV, or PPTX outputs when requested.

## Basic Usage

Start your prompt with the skill name and describe what you need.

```text
Use $pmp-project-artifacts to create a Project Charter for an IT software project.
```

Better prompt:

```text
Use $pmp-project-artifacts to create a Project Charter for a SaaS customer onboarding portal.
Delivery model: hybrid.
Timeline: 12 weeks.
Sponsor: VP Customer Success.
Technology: React frontend, .NET API, Azure SQL.
Output: Markdown.
```

## How Generation Works

The skill works in this order:

1. Understand the customer requirement, proposal, SOW, or project idea.
2. Identify the best artifact or document pack.
3. Read only the required artifact reference from `references/artifacts/`.
4. Apply customer/proposal intake rules when source files are provided.
5. Research official/vendor sources when selected technologies, APIs, SaaS platforms, cloud services, integrations, limits, security, compliance, or current PMP facts matter.
6. Generate the artifact with source inputs, assumptions, open questions, owners, approvers, traceability, quality score, and Senior PM QA.
7. Validate formal customer or technology-heavy outputs against the output contract.

## What To Provide

Provide as much as you have. Missing details can be handled as assumptions or open questions.

Useful inputs:

- Customer requirement document, proposal, SOW, discovery notes, emails, meeting notes, diagrams, or architecture files.
- Selected artifact name or document pack.
- Business goal, pain point, expected benefits, success metrics.
- Delivery approach: Agile, Scrum, Kanban, Waterfall, Hybrid, migration, integration, modernization, or recovery.
- Technology stack, SaaS products, APIs, data stores, cloud provider, identity provider, payment provider, AI provider, or integration systems.
- Timeline, budget, resources, constraints, known risks, stakeholders, approvers, and acceptance criteria.
- Desired format: Markdown, DOCX, XLSX, CSV, PPTX, or chat response.

## Common Prompt Patterns

### 1. Single Blank Template

```text
Use $pmp-project-artifacts to create a blank Risk Register template for an IT software project.
Output: Markdown table.
```

### 2. Filled Project Charter

```text
Use $pmp-project-artifacts to create a filled Project Charter.
Project: Mobile banking app modernization.
Goal: improve login reliability and reduce customer support tickets.
Delivery: hybrid.
Known constraints: 16-week timeline, existing identity provider, mobile release approvals.
Output: Markdown.
```

### 3. Customer Proposal To Starter Pack

```text
Use $pmp-project-artifacts.
I will provide customer proposal and requirement documents.
Generate a Proposal-to-Delivery Starter Pack with Business Case, Project Charter, Stakeholder Register, Scope Statement, Roadmap, RAID Log, Assumption Log, and Initial Risk Register.
Output: one Markdown file with clear sections.
```

### 4. Technology Integration Pack

```text
Use $pmp-project-artifacts.
Customer selected Salesforce, Azure Functions, Azure SQL, and a React portal.
Generate an Integration Delivery Pack.
Research official vendor documentation before drafting.
Include RTM, Product Backlog, Dependency Log, Risk Register, Test/UAT Plan, Release Readiness, Cutover Plan, and Handover Plan.
Output: Markdown.
```

### 5. Agile Execution Templates

```text
Use $pmp-project-artifacts to generate Agile Execution Pack templates for a new SaaS MVP.
Include Product Backlog, User Stories, Definition of Ready, Definition of Done, Sprint Backlog, Daily Standup, Sprint Review, Retrospective, and Agile Metrics Dashboard.
Output: Markdown.
```

### 6. Executive Status Report

```text
Use $pmp-project-artifacts to create an executive Project Status Report.
Project: CRM migration.
Status: schedule at risk because data migration testing is delayed.
Include RAG status, milestones, budget view, top risks, top issues, decisions needed, and next 2-week focus.
Output: PPTX outline and Markdown summary.
```

### 7. PMP Study Mode

```text
Use $pmp-project-artifacts to explain the difference between Risk Register, Issue Log, RAID Log, and Assumption Log for PMP study.
Include exam traps and quick memory hooks.
```

## Document Pack Selection

Use these pack names directly when you want multiple documents:

| Pack | Use When |
|---|---|
| Proposal-to-Delivery Starter Pack | Early customer proposal, discovery, or project kickoff. |
| Integration Delivery Pack | APIs, SaaS products, cloud services, identity, data, payment, or third-party systems are selected. |
| Agile Execution Pack | Scrum, Kanban, MVP, product backlog, sprint, or flow-based delivery is needed. |
| Executive Governance Pack | Sponsor, steering committee, PMO, customer leadership, or decision review is needed. |

## Output Format Examples

```text
Output: Markdown.
Output: DOCX with approval table and source notes.
Output: XLSX with separate tabs for Risk Register, Issue Log, Dependency Log, and Decision Log.
Output: PPTX for steering committee review.
Output: CSV import-ready backlog rows.
```

For DOCX, XLSX, or PPTX, ask clearly for the file format. The skill should use the document, spreadsheet, or presentation capability when available.

## Research And Anti-Hallucination Rules

For customer or technology-heavy work, the skill must not invent facts.

It should:

- Treat user-provided files as the source of truth.
- Use official/vendor documentation for selected technologies, APIs, SaaS tools, platforms, security behavior, pricing/limits, release notes, and support lifecycle.
- Include a Research Manifest when triggered.
- Mark unknowns as assumptions or open questions.
- Avoid claiming access to paid PMI books, member-only templates, or copyrighted materials unless you provide them.
- Avoid irrelevant non-software templates.

## Required Output Contract

For customer-facing or technology-heavy outputs, expect these sections or their equivalent:

- Source Inputs
- Business Understanding
- Selected Template / Pack
- Assumptions
- Open Questions
- Traceability
- Research Manifest Status
- Quality Score
- Senior PM QA

For technology-heavy Markdown outputs, validate with:

```powershell
node C:\Users\eswar\.codex\skills\pmp-project-artifacts\scripts\validate_generated_output.mjs --tech-heavy path\to\output.md
```

For customer-facing Markdown outputs with no technology research trigger:

```powershell
node C:\Users\eswar\.codex\skills\pmp-project-artifacts\scripts\validate_generated_output.mjs --customer-facing path\to\output.md
```

## Good Complete Request Example

```text
Use $pmp-project-artifacts.
Customer requirement: build a B2B customer portal for order tracking and support cases.
Provided files: proposal.docx, discovery-notes.md, architecture.png.
Selected technologies: React, Node.js, Azure SQL, Azure AD B2C, Salesforce Service Cloud.
Need: Integration Delivery Pack.
Output: Markdown first, then DOCX if the Markdown passes validation.
Must include: RTM, Product Backlog, Dependency Log, Risk Register, Test/UAT Plan, Release Readiness, Cutover Plan, Handover Plan.
Research: official vendor docs for Azure AD B2C, Salesforce APIs, and Azure SQL where project risks or requirements depend on current facts.
Quality: include source inputs, assumptions, open questions, research manifest, traceability, quality score, and Senior PM QA.
```

## Practical Tips

- Ask for one artifact when you want speed and focus.
- Ask for a pack when you are starting from a proposal or customer requirement.
- Ask for Markdown first when the content needs review before DOCX/XLSX/PPTX export.
- Provide actual proposal/customer files when you want tailored output.
- Name the selected technology stack when integrations, security, release, support, or compliance matter.
- Say "blank template" when you do not want sample data.
- Say "filled customer-ready draft" when you want a polished first version with assumptions and open questions.
