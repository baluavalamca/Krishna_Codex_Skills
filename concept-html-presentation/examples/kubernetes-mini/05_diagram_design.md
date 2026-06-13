Artifact Name: 05_diagram_design.md
Artifact Type: Markdown
Stage: Diagram Design
Topic: Kubernetes
Version: 1.0

# Diagram Design

## Overview Diagram
Purpose: Show request flow from user to control plane to worker node.

```mermaid
flowchart TD
  User[User] --> API[API Server]
  API --> Controller[Controller]
  Controller --> Node[Worker Node]
```

Caption: Kubernetes continuously reconciles requested state with running workloads.

