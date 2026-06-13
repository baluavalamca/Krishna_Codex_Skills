---
name: ai-agent-project-architect
description: Create or review AI agent project blueprints, MCP client/server designs, FastMCP architectures, RAG systems, model-routing designs, and production-ready coding-agent requirements. Use for LLM apps, tool-calling agents, multi-agent workflows, MCP clients, MCP servers, FastMCP servers, FastMCP clients, FastAPI or Python AI platforms, provider abstraction, official-doc research, ADRs, threat models, integration contracts, eval plans, observability, security, cloud deployment, networking, backup, disaster recovery, and OS-specific runtime guidance for PowerShell, Bash, containers, or CI.
---

# AI Agent Project Architect

## Operating Rule

Research first, then design, then write implementation instructions. Do not generate code or a final blueprint until the concept, official documentation constraints, and production risks have been analyzed.

Use the smallest production-safe architecture that satisfies the requirement. Prefer phased delivery over a giant one-shot build.

## Workflow

1. Clarify the target system.
   - If the user gave enough context, proceed and state assumptions.
   - If the request is vague, ask at most five practical questions about app type, model providers, RAG/data needs, production features, and desired output format.
   - Separate MVP, standard, enterprise, and future phases.

2. Research current official sources before framework-specific guidance.
   - For each selected framework, SDK, cloud service, vector database, model provider, or MCP/tool integration, prefer official documentation or user-provided documents.
   - Record findings in the generated blueprint under `docs/research/<topic>_official_research.md` or a "Research Notes" section when the user only wants one file.
   - Generate or update `docs/research/research-manifest.yaml` from `assets/templates/research-manifest.yaml` when producing a multi-file deliverable.
   - Capture package names, install commands, current imports, minimal usage patterns, deprecated APIs to avoid, auth requirements, limits, and production notes.
   - If current official docs cannot be checked, explicitly mark that part as an assumption and avoid hardcoding fragile API details.
   - Use `references/official-research-guide.md` when the task needs a repeatable research checklist.
   - For OpenAI platform, Codex, Agents SDK, Responses API, MCP, tools, and model guidance, prefer the OpenAI developer documentation MCP server when available.

3. Select the architecture by requirement, not by default stack enthusiasm.
   - Use `references/framework-selection-matrix.md` for LangChain, LangGraph, provider SDK, MCP, RAG, and database selection.
   - Use `references/mcp-client-server-patterns.md` when the request involves an MCP client, MCP server, host application, transport choice, FastMCP, or a protocol-level tool gateway.
   - Use `references/vector-db-selection-matrix.md` when retrieval, document search, citations, ACL-aware retrieval, hybrid search, or graph retrieval is in scope.
   - Use `references/provider-mapping.md` when the target platform is Azure, AWS, GCP, hybrid, multi-cloud, or not yet selected.
   - Keep model access behind a provider/router abstraction when multiple model providers or future provider swaps are likely.

4. Define clean boundaries.
   - API layer owns transport, auth checks, request validation, and response shape.
   - Business/use-case layer owns product rules and workflow decisions.
   - Agent orchestration layer owns reasoning loops, tool routing, and graph state transitions.
   - Tool/skill layer exposes safe, allowlisted capabilities with typed contracts.
   - Provider, RAG, MCP, repository, and external-system adapters own integration details.
   - Agents must not own business rules; business services must not call provider SDKs directly.

5. Model external integrations as contracts.
   - Use `references/integration-contracts.md` when the system touches third-party APIs, MCP servers, SaaS tools, approval channels, source control, ticketing, storage, identity, observability, payment, or enterprise systems.
   - Classify each integration by role first, then document auth, permissions, event model, payload schema, limits, retry/idempotency, audit, retention, failure handling, and contract tests.

6. Define the runtime and execution environment explicitly.
   - Use `references/shell-runtime-guide.md` when local execution, stdio transports, CI/CD runners, container entrypoints, or developer setup commands are in scope.
   - Do not assume both PowerShell and Bash are required. Pick the environment that matches the host OS, container base image, CI runner, or deployment target.
   - For local stdio MCP servers, document the exact launch command, working directory, runtime dependency, environment variables, and whether PowerShell, Bash, `cmd`, `uv`, `python`, `node`, or a container runtime is the entrypoint.
   - When the request spans Windows and Linux/macOS, generate separate command blocks for PowerShell and Bash.

7. Add production controls before finalizing the blueprint.
   - Security: authn/authz, tenant isolation, secrets, prompt-injection defense, tool allowlists, output filtering, human approval gates, dependency scanning, SBOM, and audit logging.
   - Reliability: timeouts, retries, idempotency, circuit breakers, recursion and tool-call limits, dead-letter handling, and deterministic fallback paths.
   - Observability: traces across API, agent, tool, database, vector store, MCP, and model provider; logs; metrics; cost tracking; SLOs; alerts.
   - Evaluation: offline regression sets, RAG quality tests, tool contract tests, model-mock tests, golden datasets, and online quality checks.
   - Data governance: classification, PII redaction, retention, deletion, residency, ACL-aware retrieval, and audit retention.
   - Platform: Docker, CI/CD gates, environment strategy, private networking, WAF/API gateway, rate limits, backup/restore, DR validation, blue-green or canary rollout, and cost controls.

8. Generate deliverables in coding-agent-ready order.
   - Objective and non-goals
   - Assumptions and research notes
   - Feature selection
   - Architecture and boundaries
   - Project structure
   - Dependencies and environment variables
   - Data model, RAG, provider, tool, and MCP contracts
   - MCP topology and runtime execution guide when applicable
   - Implementation phases
   - Module-level instructions
   - Security, compliance, observability, evaluation, deployment, networking, backup, and DR requirements
   - Testing and acceptance criteria
   - ADRs, threat model, deployment checklist, and final coding-agent execution prompt when useful

9. Run the final gap review.
   - Check `references/missing-capabilities-review.md` before calling a blueprint complete.
   - For production deployments, also check `references/cloud-deployment-reference-architecture.md`, `references/security-threat-model.md`, and `references/cicd-quality-gates.md`.
   - Run `scripts/validate_blueprint.py <blueprint-path>` when a Markdown blueprint, generated-docs folder, or implementation pack is created.
   - Make unresolved gaps explicit as open decisions, risks, or follow-up tasks.

## Default Assumptions

Use these only when the user does not specify alternatives:

```yaml
project_language: Python
python_version: "3.12+"
package_manager: uv
api_framework: FastAPI
architecture_style: modular_clean_architecture
model_access: provider_router
providers: selectable_openai_gemini_claude
provider_mode: local_or_cloud_selectable
orchestration:
  simple_agents: direct_provider_sdk_or_agents_sdk
  tool_orchestration: langchain_or_openai_agents_sdk_when_justified
  durable_workflows: langgraph_when_stateful
rag_default: hybrid_search_with_metadata_filters_and_citations
persistence: sqlalchemy_2_async_orm
observability: opentelemetry_structlog_audit_logs
evaluation: offline_regression_online_quality_checks
compliance: pii_redaction_policy_as_code_human_approval
deployment: docker_first_kubernetes_optional
```

## Bundled Resources

Load only the files needed for the current task.

- `references/architecture-principles.md`: Clean architecture boundaries and production-first rules.
- `references/agentic-ai-patterns.md`: Agent patterns and guardrails.
- `references/framework-selection-matrix.md`: Stack selection guidance.
- `references/mcp-client-server-patterns.md`: MCP host, client, server, transport, and FastMCP architecture guidance.
- `references/integration-contracts.md`: Third-party API, MCP, SaaS, webhook, and enterprise integration contract checklist.
- `references/provider-mapping.md`: Azure, AWS, GCP, hybrid, and provider-neutral platform mappings.
- `references/shell-runtime-guide.md`: PowerShell, Bash, container, and CI execution guidance.
- `references/vector-db-selection-matrix.md`: Retrieval and vector database choices.
- `references/production-deployment-principles.md`: Security, scaling, networking, DR, and operations principles.
- `references/cloud-deployment-reference-architecture.md`: Production topology and environment checklist.
- `references/security-threat-model.md`: Agentic AI threats and required security artifacts.
- `references/cicd-quality-gates.md`: CI/CD, testing, deployment, and evaluation gates.
- `references/missing-capabilities-review.md`: Final completeness checklist.
- `references/official-research-guide.md`: Official documentation research checklist.
- `assets/templates/feature-selection.yaml`: Starting feature-selection structure.
- `assets/templates/research-manifest.yaml`: Source tracking template for official documentation research.
- `assets/templates/mcp-topology-template.md`: MCP host/client/server/runtime planning template.
- `assets/templates/requirements-master-template.md`: Single-file requirements blueprint template.
- `assets/templates/project-structure-template.md`: Project structure starter.
- `assets/templates/coding-agent-execution-prompt.md`: Handoff prompt for implementation agents.
- `assets/templates/adr-template.md`: Architecture decision record template.
- `assets/templates/threat-model-template.md`: Threat model template.
- `assets/templates/deployment-checklist-template.md`: Production deployment checklist template.
- `scripts/validate_blueprint.py`: Validate generated blueprint packs for required sections, research evidence, contracts, production gates, and unresolved placeholders.

## Output Quality Bar

The result is not complete unless a coding agent can start implementation without re-discovering the architecture, boundaries, dependencies, environment strategy, security controls, test plan, deployment model, and acceptance criteria.
