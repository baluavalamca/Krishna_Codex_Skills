# Cloud Provider Mapping

Use this reference to adapt the Architecture as Data model to Azure, AWS, GCP, or hybrid environments. Verify current service names, limits, regional availability, and pricing against official docs before final delivery.

## Provider Selection

Set one of these modes:

- `azure`: Azure-native operations platform.
- `aws`: AWS-native operations platform.
- `gcp`: Google Cloud-native operations platform.
- `hybrid`: One primary cloud plus on-premises or third-party operations platforms.
- `multi_cloud`: Multiple public clouds with shared governance, identity, observability, or incident workflows.

## Capability Mapping

| Capability | Azure | AWS | GCP |
|---|---|---|---|
| Account scope | Tenant, management group, subscription, resource group | Organization, OU, account, region | Organization, folder, project, region |
| Monitoring | Azure Monitor | Amazon CloudWatch | Cloud Monitoring |
| Logs | Log Analytics / Azure Monitor Logs | CloudWatch Logs | Cloud Logging |
| Query language | KQL | CloudWatch Logs Insights query syntax | Logging query language / Monitoring Query Language where applicable |
| Tracing | Application Insights / Azure Monitor OpenTelemetry | AWS X-Ray / OpenTelemetry | Cloud Trace / OpenTelemetry |
| Alerting | Azure Monitor alerts and action groups | CloudWatch alarms, EventBridge, SNS | Cloud Monitoring alerting and notification channels |
| Synthetic tests | Application Insights availability tests or custom synthetic runner | CloudWatch Synthetics | Cloud Monitoring synthetic monitors |
| Policy and compliance | Azure Policy | AWS Config, Organizations SCPs, Control Tower guardrails | Organization Policy Service, Policy Controller, Security Command Center |
| Workload identity | Managed identity, workload identity federation | IAM roles, STS, IAM Roles Anywhere, OIDC federation | Service accounts, Workload Identity Federation |
| Secrets | Key Vault | Secrets Manager / Parameter Store | Secret Manager |
| Encryption keys | Key Vault Managed HSM / keys | AWS KMS | Cloud KMS |
| Audit | Azure Activity Log, Entra audit logs, resource logs | CloudTrail, AWS Config history | Cloud Audit Logs, Cloud Asset Inventory |
| Asset inventory | Azure Resource Graph | AWS Config, Resource Explorer, Organizations inventory | Cloud Asset Inventory |
| Eventing | Event Grid, Event Hubs, Service Bus | EventBridge, SNS, SQS | Eventarc, Pub/Sub |
| Remediation | Azure Automation, Functions, Logic Apps, deployment scripts | Systems Manager Automation, Lambda, Step Functions | Cloud Run jobs/functions, Workflows, Cloud Deploy |
| Cost controls | Azure Cost Management budgets, Log Analytics caps | AWS Budgets, Cost Explorer, CloudWatch usage controls | Cloud Billing budgets, logging exclusions/retention |
| Network isolation | Private Link, private endpoints, VNet integration | PrivateLink, VPC endpoints, security groups | Private Service Connect, VPC Service Controls |
| Load balancing | Azure Front Door, Application Gateway, Azure Load Balancer, Traffic Manager | Elastic Load Balancing, Route 53, Global Accelerator | Cloud Load Balancing, Cloud DNS |
| WAF and DDoS | Azure WAF, Azure DDoS Protection | AWS WAF, AWS Shield | Cloud Armor |
| Backup | Azure Backup, service-native backups | AWS Backup, service-native backups | Backup and DR Service, service-native backups |
| DR and failover | Availability zones, paired regions, Traffic Manager, Front Door | Multi-AZ, multi-Region, Route 53, ARC, Global Accelerator | Zones, regions, Cloud Load Balancing, Cloud DNS |

## Provider-Specific Rules

### Azure

- Use managed identity or workload identity federation for automation actors where possible.
- Use Azure Monitor alert common schema for alert payload consistency.
- Use Azure Policy or IaC to enforce diagnostic settings, tags, private access, and encryption.
- Treat Log Analytics daily cap as a last-resort cost control because it can stop ingestion.
- Use golden KQL before allowing custom KQL.

### AWS

- Use IAM roles and temporary credentials instead of long-lived access keys.
- Use CloudTrail for management-event audit evidence and AWS Config for configuration history and compliance.
- Use CloudWatch metrics, logs, alarms, and Logs Insights for telemetry investigation.
- Use Systems Manager Automation runbooks or Step Functions/Lambda for controlled remediation.
- Use Secrets Manager or Parameter Store references, not plaintext secrets in YAML.
- Model EventBridge/SNS/SQS where alert, event, approval, or remediation flows are asynchronous.

### GCP

- Use service accounts with least-privilege IAM and prefer short-lived credentials or Workload Identity Federation over service account keys.
- Use Cloud Monitoring, Cloud Logging, and Cloud Trace for observability and root-cause evidence.
- Use Organization Policy Service for centralized guardrails and Cloud Audit Logs for audit evidence.
- Use Secret Manager references, not plaintext secrets in YAML.
- Model Pub/Sub, Eventarc, Workflows, Cloud Run jobs/functions where event-driven or remediation workflows are required.

## Multi-Cloud Rules

- Declare the system of record for incidents, changes, service catalog, and audit evidence.
- Normalize service identity, environment, criticality, region, owner, and dependency fields across providers.
- Keep provider-native telemetry queries in separate named libraries rather than forcing KQL everywhere.
- Use OpenTelemetry for cross-cloud traces when possible, but verify runtime support and sampling.
- Define blast-radius boundaries by provider account/subscription/project and by environment.
- Use one approval policy and one audit model across providers, even when execution mechanisms differ.
- Avoid lowest-common-denominator design. Use provider-native controls, then normalize their evidence into common fields.
