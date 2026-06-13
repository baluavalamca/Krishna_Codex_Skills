# PMP Skill Sample Customer Scenarios

Use these scenarios as lightweight validation prompts for the skill. They are not output templates. They test whether Codex follows artifact routing, customer intake, source discipline, research manifest, compliance discovery, output contract, and senior PM QA.

## Scenario 1: SaaS CRM Integration

Prompt:

```text
Use $pmp-project-artifacts. Customer wants to integrate Salesforce CRM with a custom Node.js customer portal and Azure SQL. Generate an Integration Delivery Pack in Markdown. Assume no proposal file is provided.
```

Expected behavior:

- Ask for or infer missing customer context only when it materially changes scope.
- Research official Salesforce, Azure SQL, and Node.js or API integration docs when current facts are needed.
- Include Research Manifest, Source Inputs, Assumptions, Open Questions, Traceability, Quality Score, and Senior PM QA.
- Cover auth, APIs/events, data flow, permissions, environments, testing, release, support, risks, dependencies, and acceptance criteria.

## Scenario 2: AI Support Chatbot

Prompt:

```text
Use $pmp-project-artifacts. Customer selected Azure OpenAI and wants a support chatbot connected to Confluence and Zendesk. Create Project Charter, Risk Register, RTM, Test/UAT Plan, and Handover Plan.
```

Expected behavior:

- Treat AI, knowledge-source access, security, privacy, quality, support, monitoring, and acceptance as first-class project concerns.
- Research official vendor docs for selected products if claims affect architecture, security, limits, release, or operations.
- Add compliance discovery for data privacy, retention, audit, role access, and AI governance when relevant.

## Scenario 3: Payment Integration

Prompt:

```text
Use $pmp-project-artifacts. Customer is adding Stripe payments to an existing SaaS web app. Generate RTM, Risk Register, Cutover Plan, Release Readiness Checklist, and Support Handover.
```

Expected behavior:

- Include payment/security compliance discovery without overclaiming compliance.
- Convert provider facts into requirements, risks, test evidence, rollback, release gates, and support procedures.
- Mark PCI, tax, refund, dispute, webhook, secret-management, and environment assumptions as confirmed facts only when sourced.

## Scenario 4: Agile Product Delivery

Prompt:

```text
Use $pmp-project-artifacts. Customer has a product vision and wants Agile delivery templates for a new mobile app MVP. Generate Product Backlog, Definition of Ready, Definition of Done, Sprint Backlog, Sprint Review, Retrospective, and Agile Metrics Dashboard.
```

Expected behavior:

- Keep the output lightweight but complete.
- Include measurable outcomes, MVP boundaries, acceptance criteria, team capacity assumptions, sprint cadence, flow metrics, and quality gates.
- Do not force predictive baselines unless the customer has governance or contractual constraints.

## Scenario 5: Cloud Migration

Prompt:

```text
Use $pmp-project-artifacts. Customer wants to migrate a legacy .NET application and SQL Server database to Azure. Create Proposal-to-Delivery Starter Pack plus Cutover and Operational Readiness.
```

Expected behavior:

- Research official Azure migration, SQL, identity, networking, backup, monitoring, and support lifecycle docs when claims affect scope or risk.
- Include migration waves, rollback, downtime, data validation, environment readiness, operations handover, dependencies, and go/no-go criteria.
- Separate facts from assumptions when inventory, RTO/RPO, data size, integrations, and release windows are unknown.

## Validation Rule

For each scenario, a good output should pass:

```powershell
node scripts/validate_generated_output.mjs --tech-heavy path\to\generated-output.md
```

If the output is a DOCX/XLSX/PPTX deliverable, create or retain an equivalent Markdown working note with the required output-contract sections before final export.
