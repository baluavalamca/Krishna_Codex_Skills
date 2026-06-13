# Agentic AI Patterns

## Patterns
- Single agent: best for simple question/answer or tool use.
- Router agent: routes tasks to specialized handlers.
- Planner-executor: plans steps, then executes with tools.
- Supervisor-worker: central supervisor delegates to workers.
- Evaluator-optimizer: generates, evaluates, retries or improves.
- Human-in-the-loop: approval for sensitive or high-impact actions.
- ReAct loop: reason/action/observation with strict max-step limits.

## Guardrails
- Max iterations
- Tool allowlist
- Timeout per model/tool call
- Retry limits
- Budget limits
- Human approval for risky actions
- Compliance checks before/after model call
- Full trace and audit trail
