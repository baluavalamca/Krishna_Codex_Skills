# Security Threat Model for Agentic AI Systems

## Key Threats

### Prompt Injection
Risk: User or retrieved document instructs the model to ignore rules, leak data, or call unsafe tools.
Controls:
- Separate system, developer, tool, and retrieved context.
- Treat retrieved context as untrusted.
- Add prompt-injection scanner for documents and user inputs.
- Never allow retrieved text to override policies.

### Unsafe Tool Use
Risk: Agent calls destructive or sensitive tools incorrectly.
Controls:
- Tool allowlist.
- Tool permission scopes.
- Human approval for high-risk actions.
- Dry-run mode for write operations.
- Tool input validation and output filtering.

### Data Leakage
Risk: PII, secrets, or confidential data is sent to logs, traces, prompts, model providers, or third-party tools.
Controls:
- PII redaction before logging and external calls.
- Secret scanning.
- Data classification.
- Tenant isolation.
- Least privilege service accounts.

### Model Hallucination
Risk: Model fabricates facts, actions, or citations.
Controls:
- Grounding checks.
- Citation requirements for RAG.
- Confidence thresholds.
- Refusal/fallback path when evidence is weak.
- Offline regression evaluations.

### Supply Chain Risk
Risk: Vulnerable dependencies, images, or MCP servers.
Controls:
- Lockfiles.
- Dependency scanning.
- Container scanning.
- SBOM.
- Trusted MCP servers only.

## Required Security Artifacts
Every production blueprint should generate:
- security assumptions
- threat model
- sensitive-data policy
- tool permission matrix
- human approval policy
- audit logging policy
- incident response runbook
