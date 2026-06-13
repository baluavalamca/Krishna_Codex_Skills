Artifact Name: 02_module_breakdown.md
Artifact Type: Markdown
Stage: Module Breakdown
Topic: Kubernetes
Version: 1.0

# Module Breakdown

## Overview

### Purpose
Introduce why Kubernetes exists and what problem it solves.

### Beginner Explanation
Kubernetes keeps applications running by comparing what you asked for with what is actually running.

### Inner Concepts
- Desired state
- Reconciliation
- Pod
- Deployment

### Dependencies
- Container images
- Cluster nodes

### Configuration Notes
- Workloads are described in YAML manifests.

### Related Modules
- Architecture
- Security

### Common Mistakes
- Treating a pod like a permanent server.

### Best Practices
- Deploy through higher-level controllers such as Deployments.

### Limitations
- Kubernetes does not remove the need to design reliable applications.

