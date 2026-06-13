# Template Catalog

Use this catalog to choose the smallest useful template set. Do not generate every template unless the user asks for a full architecture pack.

| Template File | Use When | Key Inputs | Primary Output |
|---|---|---|---|
| `architecture-intake.md` | Requirement is vague or initial | BRD, goals, stakeholders, constraints | Architecture intake summary |
| `architecture-vision.md` | Need direction and alignment | business drivers, principles, success criteria | Architecture vision |
| `current-state-assessment.md` | Existing system exists | apps, infra, data, integrations, pain points | Current-state architecture assessment |
| `target-state-architecture.md` | Future architecture is requested | target capabilities, deployment model, NFRs | Target-state architecture |
| `solution-architecture-document.md` | Main architecture document | requirements, NFRs, platform, data, integrations | Full SAD |
| `architecture-options-analysis.md` | Need recommendation among choices | options, constraints, evaluation criteria | Options analysis and recommendation |
| `adr.md` | Need a decision record | decision topic, options, evidence | ADR |
| `nfr-catalog.md` | Quality requirements need structure | availability, latency, security, DR, cost | NFR catalog |
| `c4-diagram-pack.md` | Need architecture diagrams | systems, containers, components, deployment | Diagram pack |
| `drawio-architecture-diagram.md` | Need editable draw.io XML or visual diagrams | systems, components, icons/images, layout, boundaries | `.drawio`/XML diagram |
| `integration-architecture.md` | APIs/events/batch/SaaS involved | endpoints, payloads, auth, limits | Integration architecture |
| `data-architecture.md` | Data design is material | entities, stores, lineage, retention | Data architecture |
| `security-architecture.md` | Security/compliance is material | IAM, data classification, threat model | Security architecture |
| `infrastructure-architecture.md` | Infra topology is requested | compute, network, storage, sizing | Infrastructure architecture |
| `cloud-architecture.md` | Cloud workload | provider, accounts, network, services | Cloud architecture |
| `azure-cloud-architecture.md` | Azure workload | subscriptions, Entra ID, VNets, Azure services | Azure architecture |
| `aws-cloud-architecture.md` | AWS workload | accounts, IAM, VPC, AWS services | AWS architecture |
| `gcp-cloud-architecture.md` | Google Cloud workload | org/folders/projects, IAM, VPC, Google services | GCP architecture |
| `onprem-architecture.md` | On-premises workload | datacenter, virtualization, network zones | On-prem architecture |
| `onprem-vmware-architecture.md` | VMware/private cloud workload | vSphere, clusters, networks, storage, backup | VMware architecture |
| `kubernetes-platform-architecture.md` | Kubernetes workload/platform | clusters, namespaces, ingress, workloads | Kubernetes architecture |
| `hybrid-architecture.md` | Cloud plus on-premises | connectivity, identity, sync, failover | Hybrid architecture |
| `deployment-architecture.md` | Release/runtime topology matters | environments, CI/CD, artifacts | Deployment architecture |
| `observability-architecture.md` | Monitoring/operations requested | signals, dashboards, SLOs | Observability architecture |
| `backup-dr-architecture.md` | Backup, restore, HA, DR requested | RPO, RTO, data stores, topology | Backup and DR architecture |
| `production-readiness-review.md` | Go-live readiness requested | production controls, risks, evidence | PRR |
| `well-architected-review.md` | Architecture quality review requested | workload details, cloud/on-prem controls | Well-Architected review |
| `architecture-governance-checklist.md` | Signoff/readiness gate requested | standards, diagrams, decisions, risks | Governance checklist |
| `architecture-handover.md` | Engineering/ops handover requested | final architecture, runbooks, contacts | Handover document |
| `final-architecture-report.md` | Client/executive report requested | validated architecture pack | Final report |

## Routing Defaults

- Cloud SaaS: solution architecture, cloud architecture, security, integration, data, observability, backup/DR, production readiness.
- Azure workload: add Azure Cloud Architecture and Azure Well-Architected reference.
- AWS workload: add AWS Cloud Architecture and AWS Well-Architected reference.
- Google Cloud workload: add GCP Cloud Architecture and Google Cloud Architecture Framework reference.
- Kubernetes platform or app: add Kubernetes Platform Architecture plus cloud/on-prem/hybrid reference based on hosting target.
- On-prem enterprise app: solution architecture, on-prem architecture, infrastructure, security, data, deployment, observability, backup/DR.
- VMware/private cloud: add On-Prem VMware Architecture.
- Hybrid modernization: current state, target state, hybrid, integration, data, security, observability, backup/DR.
- Compliance/regulatory requirement: add compliance reference and the specific standard reference that matches the domain.
- ADR only: ADR plus official research guide.
- draw.io/XML diagram: draw.io architecture diagram, C4 diagram pack, and any relevant cloud/on-prem/hybrid/security reference.
- Well-Architected review: well-architected review plus the provider-specific Azure, AWS, or GCP reference when a provider is known.
- Proposal-to-production architecture governance: architecture intake, architecture vision, target state, governance checklist, production readiness review, final report, and TOGAF ADM reference.
- Final report: assemble only validated artifacts and unresolved risks.
