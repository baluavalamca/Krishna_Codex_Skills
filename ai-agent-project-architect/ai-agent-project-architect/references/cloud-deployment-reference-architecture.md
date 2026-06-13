# Cloud Deployment Reference Architecture

## Default Production Topology

```text
Internet
  ↓
DNS + CDN/WAF
  ↓
API Gateway / Load Balancer
  ↓
FastAPI App Containers
  ↓
Agent Orchestration Layer
  ↓
Private Services:
  - PostgreSQL
  - Redis / cache / checkpoint store
  - Vector database
  - Object storage for documents
  - Observability collector
  - MCP/tool gateway
  ↓
External Providers:
  - OpenAI / Gemini / Claude
  - Business APIs
```

## Network Principles
- Public traffic enters only through gateway/load balancer.
- App, DB, vector DB, cache, and internal tools stay in private subnets or private network segments.
- Use TLS for all external and internal service communication where possible.
- Restrict egress to approved model providers, APIs, and MCP servers.
- Add API gateway policies: authentication, rate limiting, request size limits, and WAF rules.

## Scalability Principles
- Keep API containers stateless.
- Store state in DB, cache, LangGraph checkpoint store, or durable queue.
- Use worker queues for document ingestion, long-running tools, offline evaluation, and batch jobs.
- Scale API and workers independently.
- Add autoscaling based on CPU, memory, queue length, latency, and token-call rate.

## Disaster Recovery Principles
- Define RPO and RTO.
- Back up relational DB, vector index metadata, raw documents, and configuration.
- Test restore regularly.
- Keep infrastructure as code.
- Use model-provider fallback for provider outage.
- Use deployment rollback strategy for bad releases.

## Production Environment Checklist
- dev, staging, and production are separated.
- secrets are not stored in code or images.
- migrations are automated but controlled.
- health and readiness endpoints exist.
- logs, metrics, traces, and audit events are enabled.
- smoke tests run after deployment.
- rollback procedure is documented.
