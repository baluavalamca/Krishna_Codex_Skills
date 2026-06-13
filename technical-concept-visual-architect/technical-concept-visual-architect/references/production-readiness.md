# Production Readiness

Use this for serious engineering concepts, APIs, systems, cloud services, agents, RAG, security, and support-oriented explanations.

## Production Questions

Answer these when relevant:

- What can break?
- How will we know it broke?
- What logs, metrics, traces, events, or alerts should we check?
- What are common incidents?
- What is the blast radius?
- How do we recover safely?
- How do we prevent recurrence?
- What should be tested before release?
- What operational runbook should exist?

## Security

Cover:

- authentication and authorization
- secret handling
- input validation
- injection or prompt-injection risk
- data exposure
- least privilege
- audit logging
- compliance-sensitive data

## Performance

Cover:

- latency and throughput impact
- memory and CPU usage
- concurrency behavior
- caching
- rate limits and quotas
- batching or streaming
- backpressure and timeout behavior

## Reliability

Cover:

- retries and idempotency
- failure isolation
- fallback behavior
- circuit breaking
- graceful degradation
- schema/version compatibility
- migration risk

## Observability

Recommend:

- logs for request ID, user/action context, inputs without secrets, error class, and duration
- metrics for volume, latency, error rate, saturation, cost, and retries
- traces for multi-service or agent/tool flows
- dashboards for production support and trend analysis

## Support Runbook Shape

Use this compact structure:

- Symptom
- Impact
- First checks
- Likely causes
- Safe recovery
- Escalation path
- Prevention follow-up
