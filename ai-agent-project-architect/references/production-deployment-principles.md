# Production Deployment Principles

## Security
- Use secret manager or environment variables.
- Use least privilege.
- Redact PII before logs.
- Validate all inputs.
- Use allowlisted tools and MCP servers.
- Add dependency and container scanning.

## Scalability
- Keep API stateless.
- Externalize state to DB/cache/checkpointer.
- Use async IO.
- Add rate limits and backpressure.
- Use queues for long-running ingestion/evaluation.

## Networking
- Public API gateway/reverse proxy only.
- Database, vector DB, and internal tools in private network.
- TLS everywhere.
- Explicit CORS.
- Health/readiness endpoints.

## Disaster Recovery
- Define RPO/RTO.
- Backup database, vector index, and documents.
- Create restore runbooks.
- Use provider fallback for model outages.
- Use rolling deployments and rollback plan.

## Operations
- Logs, metrics, traces.
- Alerts on errors, latency, cost, and tool failures.
- Smoke tests after deployment.
- Runbooks for common incidents.
