# Architecture Principles

## Clean Boundaries
- API routes handle HTTP only.
- Business services own business rules.
- Agents decide reasoning paths but do not own business rules.
- Tools expose safe capabilities.
- Repositories own database access.
- Providers wrap external model SDKs.

## Layered Flow
```text
Client → API → Validation/Auth → Compliance Pre-check → Business Service → Agent/Workflow → Tools/RAG/MCP/DB → Model Router → Evaluation → Audit → Response
```

## Production-First Rules
- Build incrementally in phases.
- Never hardcode secrets.
- Add tests per phase.
- Use model/provider abstraction.
- Trace every model/tool call.
- Keep local convenience scripts separate from production operations.
