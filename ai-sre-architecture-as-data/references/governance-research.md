# Governance Research Notes

Use these official-doc-backed cautions when creating or reviewing a governed AI SRE architecture. Verify current details live when possible. Cloud providers and external tools are dynamic integration targets, not a fixed list.

## Official Sources To Prefer

- Azure Monitor alerts and action groups: https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview and https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups
- Azure Monitor common alert schema: https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-common-schema
- Diagnostic settings: https://learn.microsoft.com/en-us/azure/azure-monitor/essentials/diagnostic-settings
- Diagnostic settings at scale with Azure Policy: https://learn.microsoft.com/en-us/azure/azure-monitor/platform/diagnostics-settings-policies-deployifnotexists
- Managed identities for Azure resources: https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/manage-user-assigned-managed-identities-azure-cli
- Azure Key Vault secrets: https://learn.microsoft.com/en-us/azure/key-vault/secrets/
- Log Analytics workspace, retention, and daily cap: https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-analytics-workspace-overview, https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-retention-configure, and https://learn.microsoft.com/en-us/azure/azure-monitor/logs/daily-cap
- Application Insights OpenTelemetry: https://learn.microsoft.com/en-us/azure/azure-monitor/app/opentelemetry
- Application Insights availability tests: https://learn.microsoft.com/en-us/azure/azure-monitor/app/availability
- ServiceNow ITSM Connector for Azure Monitor: https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/itsmc-connections-servicenow
- Teams Adaptive Cards and workflow bots: https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/conversations/workflow-bot-in-teams and https://learn.microsoft.com/en-us/microsoftteams/platform/task-modules-and-cards/cards/cards-reference
- AWS CloudWatch: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/
- AWS IAM roles: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS Secrets Manager: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS Config: https://docs.aws.amazon.com/config/latest/developerguide/WhatIsConfig.html
- AWS CloudTrail: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html
- AWS Systems Manager Automation: https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-automation.html
- AWS Elastic Load Balancing: https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html
- Amazon VPC: https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html
- AWS Backup: https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html
- Google Cloud Monitoring: https://cloud.google.com/monitoring/docs
- Google Cloud Logging: https://cloud.google.com/logging/docs
- Google Cloud Trace: https://cloud.google.com/trace/docs
- Google Cloud Load Balancing: https://cloud.google.com/load-balancing/docs/load-balancing-overview
- Google Cloud VPC: https://cloud.google.com/vpc/docs/overview
- Google Cloud disaster recovery planning: https://cloud.google.com/architecture/dr-scenarios-planning-guide
- Google Cloud service accounts: https://cloud.google.com/iam/docs/service-account-overview
- Google Cloud Workload Identity Federation: https://cloud.google.com/iam/docs/workload-identity-federation
- Google Cloud Secret Manager: https://cloud.google.com/secret-manager/docs/overview
- Google Cloud Organization Policy Service: https://cloud.google.com/resource-manager/docs/organization-policy/overview

## Dynamic External Integration Discovery

For any cloud provider, third-party tool, or non-native platform named by the client, research the official documentation and model the integration from first principles. Do not assume Azure, AWS, GCP, ServiceNow, GitHub, Teams, or Slack are present unless the client says so.

Classify the tool role:

- Incident or ITSM system.
- Change management or CAB workflow.
- CI/CD and deployment evidence source.
- Source control and pull request system.
- Chat, notification, or approval channel.
- CMDB, inventory, dependency graph, or service catalog.
- Observability, logging, tracing, APM, SIEM, or on-call tool.
- Secrets, identity, policy, audit, or compliance system.

Capture these fields in the integration model:

- `tool_name`
- `business_role`
- `system_of_record`
- `integration_direction`: inbound, outbound, or bidirectional
- `trigger_type`: webhook, polling, event stream, scheduled query, manual approval, or API call
- `auth_model`: managed identity, workload identity federation, OAuth, app registration, API key, PAT, certificate, or client-approved alternative
- `secret_storage`: provider-native secret manager or approved client vault reference
- `permission_scopes`
- `network_path`: public endpoint, private endpoint, private link, VPN, proxy, or integration runtime
- `payload_contract`
- `rate_limits_and_retries`
- `idempotency_strategy`
- `audit_destination`
- `failure_mode`
- `test_strategy`

## Implementation Cautions

### Azure

- Azure Monitor alerts initiate action groups. Use the common alert schema for integrations unless the client has a documented reason to use custom payloads.
- Action group webhook targets must handle Azure Monitor payload variation, retry behavior, and throttling. Prefer Logic Apps or Functions when transformation, durable retries, or private integration is required.
- Diagnostic settings collect resource logs and route platform metrics/activity logs to destinations. Resource logs are not collected by default; each monitored resource needs coverage or an Azure Policy/initiative that deploys it.
- Built-in diagnostic settings initiatives can deploy settings at scale. Include remediation tasks for existing resources, not only future resources.
- User-assigned managed identities can be reused across resources. Assign only the least roles needed for read investigation, secret access, and explicitly approved remediation.
- Store no secrets in YAML. Keep only secret names or references, and fetch values from Key Vault at runtime using managed identity.
- Treat Log Analytics daily cap as a last-resort safeguard. It can stop data ingestion and reduce observability, so pair it with warning alerts and ingestion optimization.
- Use Application Insights availability tests for HTTP/HTTPS endpoint monitoring. For complex critical journeys, model whether standard tests, custom TrackAvailability, Playwright, or another synthetic system is required.
- Use OpenTelemetry for standardized tracing where supported, but validate language/runtime support, sampling, service names, and environment tags per client stack.

### AWS

- Use IAM roles and temporary credentials for automation. Avoid long-lived access keys unless the client has a controlled exception.
- Use CloudTrail for operational and risk audit evidence; use AWS Config for configuration history, relationship tracking, and compliance evaluation.
- Use CloudWatch metrics, logs, alarms, and Logs Insights for investigation when AWS-native observability is selected.
- Use Secrets Manager or Parameter Store references for secrets, and model rotation requirements where relevant.
- Use Systems Manager Automation, Lambda, or Step Functions for remediation, with IAM service roles, concurrency limits, approvals, rollback, and CloudWatch/CloudTrail evidence.

### GCP

- Use service accounts with least-privilege IAM. Prefer short-lived credentials or Workload Identity Federation over service account keys for external workloads.
- Use Cloud Monitoring, Cloud Logging, and Cloud Trace for native telemetry and root-cause evidence when GCP-native observability is selected.
- Use Organization Policy Service for centralized guardrails and Cloud Audit Logs for audit evidence.
- Use Secret Manager references for sensitive values, and model secret versions and rollback expectations.
- Use Workflows, Cloud Run jobs/functions, Pub/Sub, or Eventarc for event-driven remediation, with approval and audit controls.

### Third-party integrations

- ServiceNow, GitHub, Teams, Slack, Jira, PagerDuty, Datadog, Splunk, Jenkins, and similar systems are examples only. Validate the actual client tool, integration surface, authentication method, support posture, and audit capability before choosing the pattern.
- For chat or approval tools, distinguish notification-only messages from actionable approval workflows with auditable callbacks.

## Validation Checklist

- Alerts include severity mapping, affected resource mapping, action group routing, and common schema handling.
- Telemetry export coverage is enforced by provider-native policy or IaC and includes remediation for existing resources.
- RBAC/IAM avoids broad administrator, owner, or user-access administration roles for the agent.
- Secret references resolve to a runtime vault access pattern.
- Golden queries are scoped by time, service, and data source; custom queries have review and cost limits.
- Dynamic dependencies come from telemetry and graph sources, and are compared against static YAML dependencies.
- Remediation actions include risk, approval rule, rollback plan, execution identity, validation query or health check, and audit destination.
- Production gates test the selected incident system, selected approval channel, synthetic monitoring, dry-run behavior, non-AI fallback alerting, audit logs, and cost controls.
