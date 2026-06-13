---
name: ai-sre-architecture-as-data
description: Create governed, auditable Architecture as Data deliverables for multi-cloud AI-assisted SRE and operations platforms across Azure, AWS, GCP, and hybrid environments with dynamic third-party integrations. Use when Codex must design, review, document, or generate reusable YAML-driven operating models, service catalogs, observability guardrails, query libraries such as KQL/Logs Insights/LogQL/logging queries, incident/change/CI/CD/chat/CMDB integrations, remediation policies, security boundaries, client proposal documents, Word/PDF reports, PowerPoint decks, Mermaid or Draw.io-style architecture diagrams, POC roadmaps, runbooks, or quality gates for cloud-native monitoring, identity, policy, secrets, audit, human-in-the-loop remediation, and any client-specific external tool that must be researched and integrated from official documentation.
---

# AI SRE Architecture as Data

## Operating Rule

Begin with research before writing deliverables. Use user-provided context first, then verify drift-prone platform details against official cloud-provider and vendor documentation when internet or connector access is available. Do not assume Azure, AWS, GCP, or any third-party tool from examples alone. Treat each cloud provider and external tool as a dynamic integration target that must be understood from official docs, client configuration, and intended role.

## Workflow

1. Clarify the engagement target: client, environment, service/runtime, cloud provider scope, account/subscription/project hierarchy, region assumptions, compliance constraints, desired artifact format, and any external systems involved.
2. Load only the references needed:
   - `references/architecture-template.yaml` for the master Architecture as Data YAML.
   - `references/cloud-provider-mapping.md` for Azure, AWS, GCP, and hybrid provider mappings.
   - `references/enterprise-architecture-checklist.md` for complete architecture domain coverage.
   - `references/deliverable-generation.md` for Word, PDF, PowerPoint, diagram, and research appendix outputs.
   - `references/diagram-templates.md` for Mermaid logical, security, network, resilience, and integration diagrams.
   - `references/delivery-playbook.md` for folder structure, proposal sections, POC roadmap, and final design principle.
   - `references/governance-research.md` for official-doc-backed implementation cautions and validation checks.
3. Select the provider mode before designing controls:
   - `azure` for Azure-native designs.
   - `aws` for AWS-native designs.
   - `gcp` for Google Cloud-native designs.
   - `hybrid` or `multi_cloud` when workloads, telemetry, identity, or governance span providers.
4. Map provider-native capabilities for observability, query language, identity, secret management, policy, audit, eventing, remediation, cost, and networking. If a capability is provided by a third-party platform instead of native cloud services, model it as an external integration.
5. Classify every external system by role before designing the integration:
   - Incident or ITSM system.
   - Change management or CAB workflow.
   - CI/CD and deployment evidence source.
   - Source control and pull request system.
   - Chat, notification, or approval channel.
   - CMDB, asset inventory, dependency graph, or service catalog.
   - Observability, tracing, logging, APM, SIEM, or on-call tool.
   - Secrets, identity, policy, audit, or compliance system.
6. For each external system, research or ask for: official API/docs, authentication model, webhook/event model, permission scopes, rate limits, network/private connectivity, payload schema, idempotency/retry behavior, audit trail, data retention, failure mode, and test strategy. If details are unknown, model them as explicit assumptions and placeholders.
7. Replace placeholders such as `<client-name>`, `<service-name>`, `<cloud-provider>`, `<account-or-project-id>`, `<region>`, `<incident-system>`, `<approval-channel>`, and `<deployment-source>` with client-specific values. Leave unknown values as explicit placeholders and list them under assumptions.
8. Generate architecture artifacts from the YAML as the source of truth. Keep documentation, diagrams, runbooks, query libraries, remediation actions, integrations, and policy checks consistent with the YAML.
9. Apply guardrails before recommending automation:
   - Prefer read-only investigation until telemetry, dependency mapping, approval, audit, rollback, and validation paths are proven.
   - Require provider-native workload identity and least-privilege access for the automation actor.
   - Store only secret references in YAML; fetch secrets at runtime from the provider-native or approved client vault.
   - Use approved golden queries first; custom queries must be explainable and reviewed for scope and cost.
   - Require human approval for write actions and any medium, high, or critical risk remediation.
   - Log evidence, decisions, approvals, actions, and recovery validation in the chosen system of record and immutable audit storage when available.
10. Produce an implementation-ready package, not just prose. Include a YAML model, integration contract, diagrams, runbook steps, risk/guardrail matrix, quality gates, and a POC or rollout plan unless the user asks for a smaller artifact.
11. Check the design against every enterprise architecture domain before final delivery: networking, load balancing, DNS, ingress/egress, security, identity, data protection, data redundancy, backup, disaster recovery, high availability, scalability, observability, monitoring, operations, governance, cost, compliance, and supportability.
12. When the user asks for final documentation, generate a complete deliverable pack: editable Markdown source, Word/DOCX report, PDF export, PowerPoint/PPTX deck, architecture diagrams, technical flow diagrams, security/network/resilience diagrams, and a research appendix with official source links.

## Output Patterns

For a client proposal, use the proposal structure and roadmap in `references/delivery-playbook.md`.

For an engineering repository, create or update this structure unless the existing repo has a stronger convention:

```text
governed-architecture-as-data/
├── README.md
├── architecture.yaml
├── governance.yaml
├── observability.yaml
├── kql-library.yaml
├── remediation-actions.yaml
├── cost-management.yaml
├── integrations.yaml
├── security.yaml
├── networking.yaml
├── resilience.yaml
├── data-protection.yaml
├── traffic-management.yaml
├── diagrams/
├── services/
├── policies/
├── runbooks/
└── generated-docs/
    ├── research-appendix.md
    ├── architecture-report.docx
    ├── architecture-report.pdf
    ├── executive-deck.pptx
    ├── proposal-document.md
    ├── architecture-diagram.md
    ├── technical-flow-diagram.md
    └── operational-runbook.md
```

For review work, lead with findings and check the model against the quality gates, security controls, incident workflow, and official documentation cautions in `references/governance-research.md`.

## Completion Checklist

Before final delivery, verify that the answer or generated files include:

- Architecture YAML source of truth with service catalog, identity, governance, observability, incident/change integration, human approval, AI agent limits, remediation allow/deny lists, cost controls, resilience, and quality gates.
- Provider mapping for Azure, AWS, GCP, or hybrid scope, including native observability, query, identity, secrets, policy, audit, remediation, and cost services.
- Dynamic integration model for every client-provided tool, including role, API/event pattern, auth, permissions, payloads, retries, audit, and test path.
- Explicit enterprise domain coverage for networking, load balancing, DNS, ingress/egress, WAF, private connectivity, DR, HA, backup, restore, data redundancy, monitoring, observability, security, compliance, cost, and operational support.
- Diagrams that match the YAML, especially dependency sources, security boundary, human approval path, and audit path.
- Final documentation pack when requested, with research traceability from official docs to architecture decisions.
- Clear operating mode: read-only, review-first, guarded remediation, or production.
- Explicit assumptions and open placeholders.
- Evidence and rollback requirements for every remediation action.
