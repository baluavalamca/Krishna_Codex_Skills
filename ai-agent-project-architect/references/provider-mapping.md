# Cloud and Provider Mapping

Use this reference when a blueprint targets Azure, AWS, GCP, hybrid, multi-cloud, or an undecided platform. Keep the architecture provider-neutral first, then map each capability to provider-specific services.

## Provider Mode

Set one:

- `local`: local-only prototype or developer tool
- `azure`: Azure deployment
- `aws`: AWS deployment
- `gcp`: GCP deployment
- `hybrid`: cloud plus on-premises or private network systems
- `multi_cloud`: active use of more than one cloud provider
- `undecided`: requirements are known but platform is not selected

## Capability Map

| Capability | Azure | AWS | GCP | Provider-neutral notes |
|---|---|---|---|---|
| Container runtime | Azure Container Apps, AKS, App Service | ECS, EKS, App Runner | Cloud Run, GKE | Pick by ops maturity, networking, scaling, and compliance needs. |
| Identity | Entra ID, managed identity | IAM, IAM Identity Center, Cognito | IAM, Cloud Identity, Identity Platform | Prefer workload identity over static secrets. |
| Secrets | Key Vault | Secrets Manager, SSM Parameter Store | Secret Manager | Define rotation, access policy, and audit logs. |
| API edge | API Management, Front Door, Application Gateway, WAF | API Gateway, CloudFront, ALB, WAF | API Gateway, Cloud Load Balancing, Cloud Armor | Include TLS, WAF, rate limits, and request logging. |
| Private networking | VNet, Private Link | VPC, PrivateLink | VPC, Private Service Connect | Restrict egress to approved model providers and systems. |
| Relational database | Azure Database for PostgreSQL | RDS/Aurora PostgreSQL | Cloud SQL/AlloyDB | Include backup, HA, read replicas, and migration tooling. |
| Vector search | Azure AI Search, PostgreSQL pgvector | OpenSearch, Aurora pgvector, Bedrock Knowledge Bases | Vertex AI Vector Search, AlloyDB/Cloud SQL pgvector | Choose based on ACLs, hybrid search, scale, and operations model. |
| Object storage | Blob Storage | S3 | Cloud Storage | Include encryption, lifecycle, legal hold, and access logs. |
| Events/queues | Event Grid, Service Bus, Event Hubs | EventBridge, SQS, SNS, MSK | Eventarc, Pub/Sub | Define ordering, retries, DLQ, and idempotency. |
| Observability | Azure Monitor, App Insights, Log Analytics | CloudWatch, X-Ray, OpenSearch | Cloud Monitoring, Cloud Logging, Trace | Use OpenTelemetry where possible. |
| Key management | Key Vault managed HSM | KMS, CloudHSM | Cloud KMS, Cloud HSM | Define key ownership and rotation. |
| CI/CD | GitHub Actions, Azure DevOps | CodePipeline, GitHub Actions | Cloud Build, GitHub Actions | Include quality gates, SBOM, image scanning, and approvals. |
| Backup/DR | Azure Backup, geo-redundant storage | AWS Backup, cross-region replication | Backup and DR Service, dual-region storage | Define RPO, RTO, restore tests, and failover runbooks. |

## Blueprint Requirements

Always include:

- Selected `provider_mode`
- Service mapping table
- Network topology
- Identity and secrets model
- Egress allowlist
- Backup and restore strategy
- DR strategy with RPO/RTO
- Load balancing and scaling plan
- Observability and incident response plan
- Cost controls and budget guardrails
- Platform-specific risks and migration considerations

