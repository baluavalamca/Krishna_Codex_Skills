# Threat Model: <Project Name>

## System Overview
Describe the app, users, data, tools, and deployment.

## Trust Boundaries
- User/browser to API
- API to agent runtime
- Agent to tools/MCP
- Agent to model providers
- App to database/vector DB

## Sensitive Data
List data types and classification.

## Threats and Controls
| Threat | Risk | Control | Owner | Status |
|---|---|---|---|---|
| Prompt injection | High | Treat retrieved context as untrusted | Engineering | Planned |
| Tool misuse | High | Tool allowlist + approval gate | Engineering | Planned |
| Data leakage | High | PII redaction + logging policy | Security | Planned |

## Human Approval Rules
Define actions requiring approval.

## Audit Requirements
Define what must be logged.

## Incident Response
Define detection, containment, recovery, and communication steps.
