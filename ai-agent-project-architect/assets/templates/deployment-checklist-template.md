# Production Deployment Checklist

## Environment
- [ ] dev/staging/prod separated
- [ ] environment variables validated
- [ ] secrets stored in secret manager
- [ ] feature flags configured

## Security
- [ ] auth enabled
- [ ] authorization enforced
- [ ] CORS configured
- [ ] rate limits configured
- [ ] PII redaction enabled
- [ ] MCP/tool allowlist enabled

## Network
- [ ] public entry only through gateway/load balancer
- [ ] DB and vector DB private
- [ ] TLS configured
- [ ] egress restricted

## Reliability
- [ ] health endpoint
- [ ] readiness endpoint
- [ ] retry and timeout policy
- [ ] circuit breakers
- [ ] rollback plan

## Data and DR
- [ ] DB backup configured
- [ ] vector index backup/rebuild plan
- [ ] object storage backup
- [ ] restore tested
- [ ] RPO/RTO documented

## Observability
- [ ] logs enabled
- [ ] metrics enabled
- [ ] traces enabled
- [ ] audit logs enabled
- [ ] dashboards created
- [ ] alerts configured

## Validation
- [ ] unit tests pass
- [ ] integration tests pass
- [ ] security scan pass
- [ ] load test pass
- [ ] smoke test pass
- [ ] RAG/agent eval pass
