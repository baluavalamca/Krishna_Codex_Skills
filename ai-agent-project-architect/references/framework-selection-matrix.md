# Framework Selection Matrix

Select frameworks by requirement. Do not force every project into the same stack.

| Requirement | Preferred path | Use when |
|---|---|---|
| Simple LLM API | Direct provider SDK behind a provider adapter | The app only needs prompt/response, structured output, or small tool use. |
| OpenAI-first agent workflow | OpenAI Agents SDK or Responses API tools behind local boundaries | The project is primarily OpenAI-based and official docs confirm the current APIs. |
| Provider-neutral model access | Model router plus provider adapters | Multiple providers, fallback, cost routing, or future provider swaps are required. |
| General tool-calling app | Direct SDK, OpenAI Agents SDK, or LangChain with typed tool contracts | Tool use is central and the chosen framework is justified by current docs. |
| Durable stateful workflow | LangGraph or equivalent state-machine workflow | Long-running, checkpointed, retryable, or human-in-loop workflows are required. |
| Multi-agent orchestration | Graph/router/supervisor patterns with explicit state and limits | Multiple agents have separate roles and need coordination. |
| Database persistence | SQLAlchemy 2 async ORM plus Alembic for Python | Relational state, audit logs, user data, or workflow state must persist. |
| PDF/manual Q&A | Page-level RAG plus metadata and citations | Users need citations into manuals, PDFs, policies, or long documents. |
| Enterprise document Q&A | Hybrid RAG, reranking, ACL-aware retrieval, audit | Enterprise permissions, quality, and traceability are required. |
| Relationship-heavy knowledge | Graph RAG plus graph database or property graph | Entity relationships, path traversal, and relationship reasoning are key. |
| External tool ecosystem | MCP plus allowlist, approval gates, and contract tests | External tools or MCP servers are part of the agent capability surface. |
| Observability | OpenTelemetry plus structured logs, metrics, traces, audit tables | Production support, cost tracking, or compliance is required. |
| Compliance | Policy-as-code, PII redaction, audit, retention, approval gates | Regulated or sensitive data is processed. |
| Local run automation | Package-manager scripts with safe dev-only port cleanup | Developers need reliable local startup and smoke tests. |
| Desktop/local executable | Optional local runner or packager | User specifically needs a packaged local app or runner. |

## Selection Rules

- Verify official docs before naming packages, import paths, or code patterns.
- Prefer direct SDK usage for simple systems; add orchestration frameworks only when they reduce real complexity.
- Prefer provider adapters over direct SDK calls from business or agent code.
- Prefer typed tool contracts and explicit approval policy over free-form tool access.
- Prefer state-machine workflows when retries, checkpoints, human approvals, or auditability matter.
