# Integration Contracts

Use this reference whenever a project blueprint includes third-party APIs, MCP servers, SaaS platforms, source control, ticketing, approval channels, identity providers, payment systems, observability tools, storage systems, or enterprise systems of record.

## Contract First

Model every external system by role before naming a vendor-specific implementation:

- `model_provider`
- `embedding_provider`
- `vector_store`
- `document_source`
- `identity_provider`
- `secrets_manager`
- `approval_channel`
- `notification_channel`
- `incident_system`
- `system_of_record`
- `source_control`
- `observability_backend`
- `payment_provider`
- `mcp_server`
- `custom_api`

Use vendor-specific names only after the role and responsibility are clear.

## Required Fields Per Integration

Document:

- Role and owner
- Official documentation source and version/date assumption
- Authentication method
- Authorization scopes or permissions
- Secret storage and rotation plan
- Network path, egress rules, TLS requirements, and private endpoint support
- Request and response payload schemas
- Webhook or event model, including ordering and replay behavior
- Rate limits, quotas, timeout behavior, and backoff guidance
- Idempotency strategy for mutating actions
- Retry, circuit breaker, and dead-letter behavior
- Data classification, retention, residency, and deletion behavior
- Audit events to emit
- Human approval rules for high-risk actions
- Failure modes and user-visible fallback behavior
- Local mock, contract test, sandbox test, and production smoke test plan

## MCP Server Rules

For MCP integrations, add:

- Server trust level: first-party, internal, vendor, community, or untrusted
- Transport: stdio, streamable HTTP, or other supported transport
- Tool allowlist and argument schema
- Dangerous tool denial list
- Per-tool approval policy
- Prompt-injection and data-exfiltration risk analysis
- Logging policy for tool calls and tool results
- Version pinning and upgrade plan

## Output Format

For each integration, include a compact table in the blueprint:

| Field | Decision |
|---|---|
| Role | |
| Provider or system | |
| Auth | |
| Permissions | |
| Events/webhooks | |
| Payload schema | |
| Limits and retries | |
| Idempotency | |
| Audit | |
| Data handling | |
| Failure behavior | |
| Tests | |

