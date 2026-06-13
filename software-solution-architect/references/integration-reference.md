# Integration Reference

Use this when systems communicate through APIs, events, files, batch, ETL/ELT, SaaS platforms, message queues, webhooks, or partner channels.

## Required Concerns

- Integration type: API, event, stream, batch, file, database link, webhook, or manual import/export.
- Producer/consumer ownership and SLA.
- Authentication and authorization.
- Payload schema, versioning, validation, and compatibility.
- Error model, retries, backoff, idempotency, replay, and dead-letter handling.
- Ordering, deduplication, correlation IDs, tracing, and audit.
- Rate limits, quotas, timeouts, circuit breakers, and throttling.
- Contract tests and test environments.
- Data privacy and retention across integration boundaries.

## Validation Lens

Every integration must document auth, payload, failure handling, observability, limits, and ownership.
