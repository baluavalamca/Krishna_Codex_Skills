# Diagram Templates

## Logical Flow

```mermaid
flowchart TD
    A[Provider Alert or Synthetic Test Failure] --> B[Create or Update Incident Record]
    B --> C[Trigger AI SRE Agent]
    C --> D[Collect Alert Context]
    D --> E[Identify Affected Service from Architecture YAML]
    E --> F[Load Static Dependencies]
    F --> G[Collect Dynamic Dependencies]
    G --> G1[Provider Service Map]
    G --> G2[OpenTelemetry Traces]
    G --> G3[Azure Resource Graph]
    G --> G4[CMDB or Service Catalog]
    G1 --> H[Run Golden Query Library]
    G2 --> H
    G3 --> H
    G4 --> H
    H --> I[Check Recent Deployments]
    I --> J[Check Synthetic Test Results]
    J --> K[Generate Root Cause Hypothesis]
    K --> L{Confidence Level?}
    L -->|Low| M[Request Human Investigation]
    L -->|Medium or High| N[Recommend Remediation]
    N --> O{Write Action Required?}
    O -->|No| P[Attach Findings to Incident]
    O -->|Yes| Q[Send Approval Request]
    Q --> R{Approved?}
    R -->|Rejected| S[Escalate to Human SRE]
    R -->|Approved| T[Execute Approved Remediation]
    T --> U[Validate Recovery]
    U --> V{Recovered?}
    V -->|Yes| W[Update Incident Work Notes]
    V -->|No| X[Escalate to Senior SRE]
    W --> Y[Generate Postmortem Draft]
    X --> Y
```

## Security Boundary

```mermaid
flowchart LR
    subgraph Governance["Governance Layer"]
        AP[Provider Policy]
        TAG[Required Tags or Labels]
        DIAG[Telemetry Export Enforcement]
        PE[Private Connectivity Requirement]
        DENY[Deny Public Access Where Supported]
    end

    subgraph SREPlatform["AI SRE Platform Account Scope"]
        AGENT[AI SRE Agent]
        MI[Workload Identity]
        KV[Secret Store]
        LAW[Central Logs]
        APPINS[Tracing / APM]
        AUDIT[Immutable Audit Storage]
    end

    subgraph TargetRG["Target Application Scopes"]
        APP[Application Workloads]
        DB[Databases]
        CACHE[Cache Layer]
        BUS[Messaging Layer]
        MON[Telemetry Export]
    end

    subgraph ExternalSystems["External Enterprise Systems"]
        ITSM[Incident / ITSM System]
        APPROVAL[Approval Channel]
        CAB[CAB / Human Approvers]
    end

    AP --> TAG
    AP --> DIAG
    AP --> PE
    AP --> DENY
    AGENT --> MI
    MI -->|Least Privilege RBAC| TargetRG
    MI -->|Runtime Secret Access| KV
    APP --> MON
    DB --> MON
    CACHE --> MON
    BUS --> MON
    MON --> LAW
    APP --> APPINS
    APPINS --> LAW
    AGENT -->|Read Telemetry| LAW
    AGENT -->|Read App Telemetry| APPINS
    AGENT -->|Update Incidents| ITSM
    AGENT -->|Approval Request| APPROVAL
    APPROVAL --> CAB
    CAB -->|Approve / Reject| AGENT
    AGENT -->|All Actions Logged| AUDIT
    MI -->|Identity Events Logged| AUDIT
    ITSM -->|Decision Record| AUDIT
```

## Integration Map

```mermaid
flowchart TD
    A[Business Application] --> B[Provider Observability]
    B --> C{Issue Detected}
    C -->|Reactive Alert| D[Azure Monitor Alert]
    C -->|Proactive Canary Failure| E[Synthetic Transaction Failure]
    D --> F[AI SRE Agent]
    E --> F
    F --> G[Architecture as Data YAML]
    F --> H[Golden Query Library]
    F --> I[Dependency Sources]
    F --> J[Recent Deployment Data]
    I --> I1[Provider Service Map]
    I --> I2[OpenTelemetry]
    I --> I3[Azure Resource Graph]
    I --> I4[CMDB or Service Catalog]
    F --> K[Root Cause Hypothesis]
    K --> L[Recommended Action]
    L --> M{Requires Approval?}
    M -->|No| N[Safe Read-Only Update]
    M -->|Yes| O[Approval Request]
    O --> P[Engineer / CAB Approval]
    P --> Q{Decision}
    Q -->|Approve| R[Execute Remediation]
    Q -->|Reject| S[Escalate to Human SRE]
    Q -->|Need More Info| T[Agent Adds More Evidence]
    R --> U[Validate Recovery]
    S --> V[Manual Investigation]
    T --> O
    U --> W[Update Incident Record]
    V --> W
    N --> W
    W --> X[Postmortem Draft]
    X --> Y[Knowledge Base / Runbook Update]
```
