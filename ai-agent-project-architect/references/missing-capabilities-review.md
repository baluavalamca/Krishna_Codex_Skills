# Missing Capabilities Review

Use this checklist before finalizing any generated AI agent project blueprint.

## Product and Requirement Clarity
- Define target users, personas, user journeys, and success metrics.
- Define non-goals to prevent over-engineering.
- Define MVP, enterprise, and future phases separately.
- Define acceptance criteria for every enabled feature.
- Define selected `provider_mode`: local, Azure, AWS, GCP, hybrid, multi-cloud, or undecided.

## Research and Source Traceability
- Add official documentation research notes before framework-specific implementation details.
- Add `research-manifest.yaml` for multi-file deliverables.
- Mark unverified guidance as assumptions.
- List deprecated APIs or older patterns avoided.
- Track which source influenced each major architecture decision.

## Architecture Decisions
- Generate ADRs for major choices: orchestration, model provider, RAG strategy, vector DB, database, deployment target, auth, observability, and compliance.
- Include alternatives considered and reasons for rejection.
- Record assumptions, risks, trade-offs, and rollback options.

## Security and Governance
- Add threat modeling using STRIDE or equivalent.
- Enforce authentication and authorization patterns.
- Add tenant isolation when building SaaS or multi-user systems.
- Add secrets management, key rotation, dependency scanning, SBOM, and container scanning.
- Add prompt-injection defense, tool allowlisting, output filtering, and human approval for high-risk actions.

## Integration Contracts
- Model every third-party system by role first, not vendor name first.
- Define auth, permissions, payload schema, webhook/event model, rate limits, retries, idempotency, audit, retention, failure behavior, and contract tests.
- Define MCP trust level, transport, tool allowlist, denial list, and per-tool approval policy for every MCP server.

## Data Governance
- Define data classification: public, internal, confidential, regulated.
- Define retention and deletion rules.
- Define audit log retention.
- Define data residency constraints.
- Define PII redaction and sensitive-data masking before logs, traces, prompts, and third-party tool calls.

## RAG and Knowledge Quality
- Define ingestion pipeline: source connectors, parsing, chunking, enrichment, indexing, and re-indexing.
- Define document permissions and ACL-aware retrieval.
- Add citation requirements and grounding checks.
- Define vector DB decision matrix.
- Define stale-document handling and re-index schedule.

## Agent Reliability
- Add max steps, max tool calls, recursion limits, timeouts, retries, and circuit breakers.
- Add deterministic fallback paths.
- Add budget limits for tokens, latency, and tool calls.
- Add state validation between workflow nodes.
- Add dead-letter handling for failed async jobs.

## Observability and Operations
- Define SLOs for latency, uptime, error rate, retrieval quality, and model cost.
- Add dashboards for request flow, model calls, RAG quality, tool calls, cost, and compliance decisions.
- Add alerting and incident runbooks.
- Add trace correlation across API, agent, tool, DB, vector DB, and model provider.

## Deployment and Platform
- Define environment strategy: local, dev, staging, production.
- Add provider mapping for Azure/AWS/GCP/hybrid/multi-cloud when deployment target is selected or undecided.
- Define CI/CD pipeline with quality gates.
- Define rollback, blue-green/canary deployment strategy.
- Define backup/restore and disaster recovery validation.
- Define network segmentation, private endpoints, TLS, API gateway, WAF, and rate limits.
- Define load balancing, autoscaling, egress allowlist, and cost guardrails.

## Testing
- Add unit, integration, contract, E2E, security, load, chaos, and regression eval tests.
- Add golden datasets for RAG and agent behavior.
- Add mock model provider for deterministic tests.
- Add MCP/tool contract tests.

## Documentation and Developer Experience
- Add quickstart guide.
- Add local setup and troubleshooting guide.
- Add API docs and example requests.
- Add operations runbook.
- Add contribution guide and coding standards.
- Add coding-agent execution prompt that lists exact phase order and verification commands.
