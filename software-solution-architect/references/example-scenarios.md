# Example Scenarios

Use these scenarios to test whether the skill loads the right references and produces enough evidence.

## Cloud SaaS Example

Prompt: "Use $software-solution-architect to create a solution architecture document and draw.io context diagram for a multi-tenant SaaS claims-processing system on Azure."

Expected references:

- `template-catalog.md`
- `production-grade-rules.md`
- `official-research-guide.md`
- `cloud-reference.md`
- `azure-well-architected-reference.md`
- `security-reference.md`
- `data-reference.md`
- `integration-reference.md`
- `observability-reference.md`
- `dr-reference.md`
- `drawio-reference.md`

Expected outputs:

- Solution Architecture Document.
- C4 or draw.io architecture diagram.
- NFR Catalog.
- Security Architecture.
- Production Readiness Review.

## On-Prem Enterprise App Example

Prompt: "Use $software-solution-architect to design an on-prem claims workflow application for a regulated enterprise datacenter."

Expected references:

- `onprem-reference.md`
- `infrastructure-reference` content through the infrastructure template.
- `security-reference.md`
- `data-reference.md`
- `observability-reference.md`
- `dr-reference.md`

Expected outputs:

- Current State Assessment when existing system details are provided.
- On-Prem Architecture.
- Infrastructure Architecture.
- Security Architecture.
- Backup and DR Architecture.

## Hybrid Modernization Example

Prompt: "Use $software-solution-architect to prepare target-state architecture for modernizing an on-prem ERP integration layer into a hybrid cloud event-driven design."

Expected references:

- `togaf-adm-reference.md`
- `hybrid-reference.md`
- `cloud-reference.md`
- `onprem-reference.md`
- `integration-reference.md`
- `data-reference.md`
- `security-reference.md`

Expected outputs:

- Current State Assessment.
- Target State Architecture.
- Hybrid Architecture.
- Integration Architecture.
- ADRs for eventing, connectivity, identity, and data sync.

## ADR Example

Prompt: "Use $software-solution-architect to create an ADR comparing synchronous REST, async messaging, and managed event streaming."

Expected references:

- `official-research-guide.md`
- `integration-reference.md`

Expected output:

- One ADR with evidence reviewed, options, decision, tradeoffs, consequences, risks, and action items.

## draw.io XML Example

Prompt: "Use $software-solution-architect to create an editable draw.io XML architecture diagram for a web app, API, database, identity provider, and external payment API."

Expected references:

- `drawio-reference.md`
- `c4-diagram-pack.md`
- Relevant cloud/on-prem/hybrid reference.

Expected output:

- `.drawio` or `.xml` file.
- Validation with `scripts/validate_drawio_xml.py`.
