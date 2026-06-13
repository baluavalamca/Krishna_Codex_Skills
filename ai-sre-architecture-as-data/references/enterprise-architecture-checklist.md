# Enterprise Architecture Checklist

Use this checklist before delivering any Architecture as Data package. Every domain must be addressed explicitly, even if the answer is "not applicable" with a reason.

## Network Architecture

- Cloud network scope: Azure VNet, AWS VPC, GCP VPC, on-premises, or hybrid.
- Subnet strategy by tier, zone, region, and environment.
- Routing, route tables, UDRs, transit gateways, hubs, spokes, peering, shared VPC, or equivalent.
- North-south ingress and egress paths.
- East-west service-to-service paths.
- Private connectivity: Private Link, VPC endpoints, Private Service Connect, VPN, ExpressRoute, Direct Connect, Cloud Interconnect, or equivalent.
- Internet exposure, public IP policy, NAT, proxy, egress filtering, and outbound allowlists.
- DNS, private DNS zones, split-horizon DNS, service discovery, and failover records.
- Network segmentation, firewall policy, security groups, NSGs, NACLs, microsegmentation, and zero-trust boundaries.

## Traffic Management and Load Balancing

- Global, regional, internal, and external load balancing requirements.
- Layer 4 versus Layer 7 routing.
- Health probes, backend health checks, and unhealthy target behavior.
- TLS termination, certificate source, cipher policy, mTLS if required.
- WAF or application protection policy.
- CDN, edge caching, global accelerator, traffic manager, or DNS-based steering.
- Blue-green, canary, weighted, priority, failover, and rollback routing.
- Session affinity, connection draining, timeout, retry, and circuit breaker policy.

## Reliability, HA, and Disaster Recovery

- Availability target, SLO/SLA, critical user journeys, and error budget.
- Zone redundancy and multi-AZ or multi-zone design.
- Region redundancy and active-active, active-passive, pilot-light, warm-standby, or backup-restore strategy.
- RTO and RPO per workload, data store, and dependency.
- Failover trigger, decision authority, automation level, and approval rule.
- DR runbook with concrete commands or platform actions.
- DR testing cadence, evidence, success criteria, and rollback to primary.
- Failure mode analysis for compute, network, identity, data, dependency, deployment, and operator error.
- Self-healing and self-preservation patterns with limits and audit.

## Data Protection, Redundancy, and Backup

- Data classification and residency requirements.
- Data stores, stateful dependencies, and source-of-truth ownership.
- Replication mode: synchronous, asynchronous, zone-redundant, geo-redundant, cross-region, cross-account, or cross-project.
- Backup scope: databases, object stores, file shares, VM disks, configs, secrets metadata, IaC state, and critical platform settings.
- Backup schedule, retention, immutability, vaulting, encryption, and access separation.
- Restore testing cadence, sampled restore evidence, and restore-time measurement.
- Point-in-time recovery, versioning, soft delete, purge protection, and legal hold requirements.
- Data deletion, archival, lifecycle policy, and retention compliance.

## Security and Compliance

- Identity model for humans, workloads, automation, and break-glass.
- Least-privilege roles and forbidden roles.
- Secret management and runtime retrieval.
- Encryption in transit and at rest, key management, rotation, and customer-managed key requirements.
- WAF, DDoS protection, firewall, endpoint protection, and vulnerability management.
- Supply-chain controls: IaC scanning, dependency scanning, image scanning, signing, SBOM, and provenance.
- Audit logs, security logs, immutable storage, SIEM integration, and incident response.
- Compliance mappings, control ownership, evidence collection, and exception handling.

## Observability and Monitoring

- Metrics, logs, traces, events, audit logs, synthetic tests, and business KPIs.
- Service health model: healthy, degraded, unhealthy, maintenance, and unknown.
- Golden signals: latency, traffic, errors, saturation, availability, and dependency health.
- Correlation identifiers, trace propagation, service names, environment tags, and owner tags.
- Alert severity mapping, routing, deduplication, suppression, and escalation.
- Dashboards for operations, service owners, executives, and incident responders.
- Query library with provider-specific golden queries and cost controls.
- Telemetry retention, sampling, PII redaction, and storage routing.

## Operations and Governance

- Incident, problem, change, and postmortem workflow.
- Human approval path for risky actions.
- Runbooks for investigation, approval, remediation, rollback, failover, restore, and validation.
- Quality gates for pre-production and production.
- Policy-as-code, drift detection, and remediation workflow.
- Ownership model: business owner, technical owner, service owner, on-call group, approver group.
- Cost budgets, anomaly detection, query controls, and optimization review.
- Lifecycle management, patching, dependency upgrades, deprecation tracking, and support boundaries.
