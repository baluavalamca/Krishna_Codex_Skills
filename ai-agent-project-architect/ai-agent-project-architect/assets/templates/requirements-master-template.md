# AI Agent Project Blueprint

## 1. Objective

State the product goal, target users, business outcome, and success metrics.

## 2. Non-Goals

List what is intentionally out of scope for MVP, standard, and enterprise phases.

## 3. Assumptions

Record all assumptions about users, data, model providers, deployment platform, budget, compliance, and timeline.

## 4. Official Research Notes

Summarize official documentation or user-provided sources used before design.

For each source, include:

- Source title
- Publisher/vendor
- URL or local path
- Access date
- Product/framework version assumption
- Decision influenced
- Deprecated API or old pattern avoided

For multi-file deliverables, also create `docs/research/research-manifest.yaml`.

## 5. Feature Selection

Paste or generate `feature-selection.yaml`. Include the selected mode: `mvp`, `standard`, `enterprise`, or `future`.

## 6. Architecture Overview

Describe the architecture and why it fits the requirement. Include:

- High-level component diagram
- Request flow
- State flow for agent/workflow systems
- Data flow
- Trust boundaries
- Synchronous vs asynchronous responsibilities

## 7. Architecture Decisions

Create one ADR, architecture decision record, for each major decision:

- Model provider and routing
- Orchestration approach
- RAG strategy
- Vector/search store
- Database and ORM
- Third-party integration approach
- Deployment target
- Identity, security, and compliance model
- Observability and evaluation strategy

## 8. Clean Boundaries

Define module ownership:

- API and transport
- Validation, auth, and compliance pre-check
- Business/use-case services
- Agent orchestration
- Tool and skill contracts
- Provider adapters
- RAG and retrieval
- MCP and external integrations
- Repositories and persistence
- Evaluation and observability
- Audit and compliance

## 9. Project Structure

Generate the folder structure before coding. Explain the responsibility of each top-level package.

## 10. Dependencies

List dependencies with install commands, purpose, source, and version assumptions. Use `uv add` for Python projects unless the user selected another package manager.

## 11. Environment and Configuration

Define `.env.example` values, config files, secrets policy, local/dev/staging/prod differences, and safe defaults. Do not include real secrets.

## 12. Data Model

Include relational schema, migration strategy, audit tables, retention rules, and backup/restore requirements.

## 13. RAG and Knowledge Architecture

If RAG is enabled, define:

- Source connectors
- Parsing and chunking
- Metadata model
- ACL-aware retrieval
- Embeddings
- Vector/search store
- Hybrid search and reranking
- Citation policy
- Stale document handling
- Re-indexing schedule
- RAG evaluation dataset

## 14. Model Provider Architecture

Define provider abstraction, routing, fallback, cost controls, timeout policy, retry policy, model selection, and provider-specific configuration.

## 15. MCP Topology and Runtime

If MCP is in scope, define:

- Host application
- MCP client responsibilities
- MCP server responsibilities
- Transport: stdio, streamable HTTP, in-memory, or legacy compatibility mode
- Whether the client is built with the official MCP SDK or FastMCP client
- Whether the server is built with the official MCP SDK or FastMCP server
- PowerShell commands when Windows applies
- Bash commands when Linux or macOS applies
- Container or CI launch commands when those differ from local development
- Validation commands for listing tools, reading resources, and calling tools

## 16. Tool, Skill, and MCP Contracts

For each tool or external system, document:

- Role
- Auth and permissions
- Tool allowlist and denial list
- Input/output schema
- Event/webhook model
- Limits and retries
- Idempotency
- Audit log events
- Human approval rules
- Failure behavior
- Contract tests

## 17. Security and Compliance

Include authentication, authorization, tenant isolation, prompt-injection defenses, tool allowlist policy, data classification, PII handling, secrets, supply-chain checks, SBOM, audit logs, human approvals, and incident response.

## 18. Observability and Operations

Define logs, metrics, traces, dashboards, alerts, SLOs, cost tracking, runbooks, and trace correlation across API, agent, tools, database, vector store, MCP, and model providers.

## 19. Evaluation and Testing

Define unit, integration, contract, E2E, security, load, chaos, smoke, RAG quality, golden dataset, and agent behavior regression tests.

## 20. Deployment and Platform

Define provider mode, platform mapping, containerization, CI/CD gates, environments, private networking, egress allowlist, API gateway, WAF, rate limits, rollout strategy, and rollback.

## 21. Backup, Redundancy, and Disaster Recovery

Define backup scope, restore tests, RPO, RTO, HA, failover, data replication, regional strategy, and DR runbooks.

## 22. Implementation Phases

Split delivery into phases. Each phase must include objective, files/modules, tests, acceptance criteria, and rollback notes.

## 23. Acceptance Criteria

The project is complete only when:

- Official research notes are present
- Architecture decisions are recorded
- Required tests pass
- Smoke tests pass
- Security and threat model are complete
- Observability and evaluation are wired
- Deployment checklist is complete
- Backup/DR plan is defined
- Documentation and runbooks are updated

## 24. Coding-Agent Execution Prompt

Paste a final execution prompt that tells a coding agent exactly how to implement the blueprint phase by phase.
