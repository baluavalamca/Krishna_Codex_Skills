---
name: software-solution-architect
description: Use when creating or reviewing senior solution architect artifacts for software systems across cloud, on-premises, hybrid, or multi-cloud environments, including SADs, architecture vision, current/target state, ADRs, C4 diagrams, draw.io XML, security, data, integration, infrastructure, deployment, observability, DR, Well-Architected reviews, production readiness, governance, handover, and final architecture reports.
---

# Software Solution Architect

## Operating Rule

Research first, then select the smallest useful template set, then generate the requested document. Do not create a final architecture artifact from memory alone when current official documentation, user-provided requirements, platform constraints, or regulatory/security details can materially change the answer.

This skill is for senior solution architect artifacts only. Do not generate PMP-heavy project management documents unless they are needed as supporting context for architecture decisions.

## Workflow

1. Intake the requirement.
   - Read uploaded requirement documents, pasted context, diagrams, existing architecture notes, and user constraints.
   - If key context is missing, search official or primary sources before filling platform, cloud, security, integration, or production-readiness details.
   - Treat unknowns as assumptions or open questions; do not invent project-specific facts.

2. Select the required template pack.
   - Use `references/template-catalog.md` to identify the requested artifact and adjacent templates that are necessary for completeness.
   - Load only references relevant to the request:
     - Cloud workload: `references/cloud-reference.md`
     - On-premises workload: `references/onprem-reference.md`
     - Hybrid or multi-cloud workload: `references/hybrid-reference.md`
     - Security or compliance: `references/security-reference.md`
     - Data, storage, migration, reporting, retention: `references/data-reference.md`
     - APIs, events, batch, SaaS, external systems: `references/integration-reference.md`
     - Monitoring, logs, traces, SLOs, runbooks: `references/observability-reference.md`
     - Backup, restore, HA, DR, resilience: `references/dr-reference.md`
     - draw.io XML, `.drawio`, image-based diagrams, or editable visual diagrams: `references/drawio-reference.md`
     - TOGAF/ADM lifecycle, governance, or proposal-to-production routing: `references/togaf-adm-reference.md`
     - Well-Architected review: `references/well-architected-reference.md`
     - Azure review: `references/azure-well-architected-reference.md`
     - AWS review: `references/aws-well-architected-reference.md`
     - Google Cloud review: `references/gcp-well-architected-reference.md`
     - Compliance, privacy, regulated workloads, or audit requirements: `references/compliance-reference.md`
     - ISO 27001/ISMS: `references/iso27001-reference.md`
     - SOC 2: `references/soc2-reference.md`
     - PCI DSS/payment cards: `references/pci-dss-reference.md`
     - HIPAA/ePHI/US healthcare: `references/hipaa-reference.md`
     - GDPR/EU personal data: `references/gdpr-reference.md`
     - India DPDP/digital personal data: `references/india-dpdp-reference.md`
   - Use `references/production-grade-rules.md` for every artifact.
   - Use `references/official-research-guide.md` whenever external research is required.

3. Generate Markdown first.
   - Start from the matching file in `assets/templates/`.
   - Fill every required section, or mark a section as `Not applicable` with rationale.
   - Cite user-provided documents or official/primary sources for major platform, security, cloud, or standards claims.
   - Include diagrams as Mermaid, PlantUML, C4-PlantUML, Structurizr DSL, draw.io XML, or clearly described diagram instructions when a rendering tool is not requested.
   - Use Mermaid as the default fast diagram format. Use draw.io XML when the user asks for editable diagrams, `.drawio`, XML, component-image diagrams, or visual architecture diagrams.
   - For visual diagrams, prefer official provider icons or local/generated component images and reference them in the draw.io XML using stable asset paths or embedded image data where appropriate.

4. Validate before delivery.
   - For template library checks, run `scripts/validate_template.py <skill-folder>`.
   - For generated artifacts, run `scripts/validate_output.py <artifact-or-folder>` when a Markdown output, document pack, or final report is created.
   - Fix missing required sections, weak diagrams, unresolved placeholders, missing evidence, and absent production gates before calling the output complete.

5. Export only when requested.
   - Provide Markdown by default.
   - Create DOCX, PDF, PPTX, or a diagram pack only when the user asks for those formats.
   - If exporting, preserve evidence links, decisions, risks, validation summary, and signoff criteria.

## Default Template Selection

- Vague business requirement: start with Architecture Intake, Architecture Vision, Solution Architecture Document, NFR Catalog, ADR, and C4 Diagram Pack.
- Existing system modernization: add Current State Assessment, Target State Architecture, Integration Architecture, Data Architecture, and Production Readiness Review.
- Cloud build: add Cloud Architecture, Security Architecture, Observability Architecture, Backup and DR Architecture, and Well-Architected Review.
- On-prem build: add On-Prem Architecture, Infrastructure Architecture, Security Architecture, Observability Architecture, and Backup and DR Architecture.
- Hybrid build: add Hybrid Architecture plus the relevant cloud and on-prem references.
- Single decision request: generate only an ADR and cite the evidence used.

## Bundled Resources

- `references/template-catalog.md`: template router and artifact intent.
- `references/production-grade-rules.md`: universal completeness rules.
- `references/official-research-guide.md`: official-source research and citation workflow.
- `references/togaf-adm-reference.md`: proposal-to-production lifecycle and governance mapping.
- `references/well-architected-reference.md`: cloud/on-prem-neutral review scoring and evidence model.
- `references/azure-well-architected-reference.md`: Azure Well-Architected review guidance.
- `references/aws-well-architected-reference.md`: AWS Well-Architected review guidance.
- `references/gcp-well-architected-reference.md`: Google Cloud architecture framework review guidance.
- `references/compliance-reference.md`: compliance router for regulated architecture.
- `references/iso27001-reference.md`: ISO 27001 ISMS architecture concerns.
- `references/soc2-reference.md`: SOC 2 trust services architecture concerns.
- `references/pci-dss-reference.md`: PCI DSS architecture concerns.
- `references/hipaa-reference.md`: HIPAA Security Rule architecture concerns.
- `references/gdpr-reference.md`: GDPR privacy architecture concerns.
- `references/india-dpdp-reference.md`: India DPDP architecture concerns.
- `references/cloud-reference.md`: cloud architecture guidance.
- `references/onprem-reference.md`: on-premises architecture guidance.
- `references/hybrid-reference.md`: hybrid and multi-cloud guidance.
- `references/security-reference.md`: security architecture and verification guidance.
- `references/data-reference.md`: data architecture guidance.
- `references/integration-reference.md`: integration contract guidance.
- `references/observability-reference.md`: observability and operations guidance.
- `references/dr-reference.md`: backup, restore, HA, and DR guidance.
- `references/drawio-reference.md`: draw.io XML, `.drawio`, and visual component-image diagram guidance.
- `references/example-scenarios.md`: pressure scenarios for cloud, on-prem, hybrid, ADR, and draw.io outputs.
- `assets/templates/*.md`: one production-grade Markdown template per architecture artifact.
- `scripts/validate_template.py`: validates the template library.
- `scripts/validate_output.py`: validates generated Markdown artifacts.
- `scripts/validate_drawio_xml.py`: validates draw.io XML structure for generated `.xml` or `.drawio` files.
- `scripts/generate_architecture_pack.py`: creates a selected architecture pack from requirements text.
- `scripts/assemble_final_report.py`: assembles validated artifacts into a final report draft.
- `scripts/score_architecture_pack.py`: scores architecture pack maturity/readiness by evidence coverage.
- `scripts/verify_drawio_visual.py`: adds visual/layout checks on top of draw.io XML validation.
- `assets/examples/sample-cloud-context.drawio`: draw.io XML smoke-test sample.

## Output Quality Bar

The artifact is not complete unless a senior engineer, security reviewer, platform engineer, operations lead, and delivery team can understand the architecture, trace decisions to requirements, see unresolved risks, and determine whether the solution is production-ready.
