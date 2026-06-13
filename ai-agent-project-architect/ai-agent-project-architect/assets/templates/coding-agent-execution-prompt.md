# Coding Agent Execution Prompt

Read the blueprint, `feature-selection.yaml`, `research-manifest.yaml`, ADRs, threat model, project structure, deployment checklist, and all referenced templates before coding.

Your job is to implement the AI agent project exactly as specified, phase by phase.

Rules:

1. Verify official documentation for every enabled framework, SDK, cloud service, model provider, vector store, and MCP/tool integration before implementation.
2. Keep agent orchestration separate from business rules.
3. Keep provider SDK calls inside provider adapter modules only.
4. Keep database access inside repository modules only.
5. Keep tool and MCP capabilities behind typed allowlisted contracts.
6. Add human approval gates for high-risk tool actions.
7. Add audit logs for security, compliance, model calls, tool calls, data access, and user-impacting decisions.
8. Add tests after every phase.
9. Use deterministic mocks for model providers in unit and regression tests.
10. Add observability, evaluation, compliance, and cost tracking before calling the system production-ready.
11. Add Docker deployment, local runner scripts, CI/CD quality gates, and smoke tests.
12. Do not commit real secrets. Create `.env.example` only.
13. Finish with a production readiness checklist and unresolved risks.
14. If MCP is in scope, make host, client, and server boundaries explicit and choose official MCP SDK or FastMCP intentionally.
15. If local or cross-platform execution is in scope, provide the exact PowerShell and/or Bash commands required by the real target environment.

Required verification commands should be adapted to the chosen stack. For a Python `uv` project, include at minimum:

```bash
uv sync
uv run pytest
uv run ruff check .
uv run mypy .
uv run agent-smoke-test
```

If a command is not applicable, replace it with the equivalent for the chosen stack and explain why.
