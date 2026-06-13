# Compliance Reference Router

Use this when requirements mention audit, compliance, privacy, regulated workloads, payment data, healthcare data, personal data, or certification.

## Routing

| Trigger | Load |
|---|---|
| ISO 27001, ISMS, information security management | `iso27001-reference.md` |
| SOC 2, Trust Services Criteria, service organization audit | `soc2-reference.md` |
| Cardholder data, payments, PCI, card processing | `pci-dss-reference.md` |
| HIPAA, ePHI, US healthcare | `hipaa-reference.md` |
| GDPR, EU personal data, data subject rights | `gdpr-reference.md` |
| India DPDP, digital personal data in India | `india-dpdp-reference.md` |

## Universal Compliance Architecture Concerns

- Scope boundary and systems in/out of compliance scope.
- Data classification and regulated data flow.
- Identity, access, least privilege, and privileged access.
- Encryption, key management, and secrets.
- Logging, monitoring, evidence retention, and audit trails.
- Data retention, deletion, residency, and legal hold.
- Vendor/third-party responsibility model.
- Control mapping, evidence owner, test method, and residual risk.

## Output Rule

Architecture documents must state whether each control is implemented, partially implemented, not applicable, or an open risk. Do not imply compliance certification from architecture design alone.
