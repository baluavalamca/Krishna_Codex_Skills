# Azure Well-Architected Reference

Use this when the workload runs on Azure or Azure is a candidate platform.

## Official Sources

- Framework overview: https://learn.microsoft.com/en-us/azure/well-architected/what-is-well-architected-framework
- Solution architect responsibilities: https://learn.microsoft.com/en-us/azure/well-architected/architect-role/checklist
- Reliability checklist: https://learn.microsoft.com/en-us/azure/well-architected/reliability/checklist
- Security checklist: https://learn.microsoft.com/en-us/azure/well-architected/security/checklist
- Operational excellence checklist: https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/checklist

## Azure Pillar Review Areas

- Reliability: simplicity, critical flow rating, failure mode analysis, recovery targets, redundancy, health model, DR.
- Security: security baseline, secure development lifecycle, Zero Trust alignment, threat model, secrets, data protection, security monitoring.
- Cost Optimization: cost model, budgets, utilization, service selection, lifecycle, governance.
- Operational Excellence: standard practices, transparent SDLC, DevOps, automation, observability, incident response, continuous improvement.
- Performance Efficiency: capacity, scalability, benchmarking, data-driven choices, service limits.

## Azure-Specific Evidence

- Subscription and management group model.
- Region and availability-zone strategy.
- Azure Policy/landing zone alignment.
- Identity model with Microsoft Entra ID and managed identities where applicable.
- Network topology with VNets, private endpoints, DNS, ingress/egress, and firewall/WAF controls.
- Azure Monitor/Application Insights/log analytics strategy where applicable.
- Backup, restore, and DR design with tested RPO/RTO.
- Cost management, tagging, and budget controls.
