# AWS Well-Architected Reference

Use this when the workload runs on AWS or AWS is a candidate platform.

## Official Sources

- Framework overview: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- Definitions and pillars: https://docs.aws.amazon.com/en_us/wellarchitected/latest/framework/definitions.html
- Operational excellence: https://docs.aws.amazon.com/wellarchitected/latest/framework/a-operational-excellence.html
- Security question example: https://docs.aws.amazon.com/en_us/wellarchitected/latest/framework/sec-01.html
- Reliability foundations: https://docs.aws.amazon.com/en_en/wellarchitected/latest/framework/rel-found.html
- Performance question example: https://docs.aws.amazon.com/wellarchitected/latest/framework/perf-01.html

## AWS Pillar Question Areas

- Operational Excellence: organization, prepare, operate, evolve; observability, deployment risk, readiness to support, operational events, continuous improvement.
- Security: secure operations, identity, permissions, detection, network protection, compute protection, data classification, data protection at rest and in transit, incident response.
- Reliability: quotas and constraints, network topology, distributed-system failure prevention and mitigation, change management, backup, fault isolation, component failure, reliability testing, DR.
- Performance Efficiency: resource and architecture selection, compute, storage, database, network, benchmarking, data-driven evolution.
- Cost Optimization: cloud financial management, expenditure awareness, resource selection, demand/supply management, pricing models, data transfer, ongoing optimization.
- Sustainability: resource utilization, demand alignment, data patterns, software/hardware patterns, managed services, improvement cycles.

## AWS-Specific Evidence

- Account and AWS Organizations structure.
- Region/AZ placement and fault isolation.
- IAM role, permission boundary, and workload identity model.
- VPC, subnet, routing, DNS, private connectivity, security group, NACL, WAF, and egress model.
- Service quotas and scaling limits.
- Observability with logs, metrics, traces, alarms, and incident process.
- Backup/restore and DR test evidence.
- Cost allocation tags, budgets, and optimization actions.
