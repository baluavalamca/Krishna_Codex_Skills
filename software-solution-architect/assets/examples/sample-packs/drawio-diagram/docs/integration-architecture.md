# Integration Architecture Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Define how systems exchange data and commands through APIs, events, batch, files, SaaS, or partner integrations. Audience: architects, engineers, API owners, data owners, security, operations, and QA.

## Input Contract
Requires systems, endpoints, event topics, payloads, auth, ownership, limits, SLAs, and failure expectations.

## Output Contract
Produces integration contracts, flows, failure handling, and test requirements.

## Requirement and Context Summary
- Integration goals:
- Producers:
- Consumers:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Integration Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:

## Architecture Views and Diagrams
- Integration context diagram.
- Sequence/event flow diagram.
- Error and retry flow.

## Template-Specific Content
- Integration inventory.
- API/event/batch/file contracts.
- Auth and authorization.
- Payload schemas and versioning.
- Retry, idempotency, replay, and dead-letter handling.
- Rate limits, timeouts, and circuit breakers.
- Audit, tracing, and contract tests.

## Decisions and Rationale
| Integration Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] Every integration has owner, auth, payload, and SLA.
- [ ] Failure behavior is defined.
- [ ] Observability and audit are defined.
- [ ] Contract tests are specified.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The integration architecture is accepted when producers and consumers approve the contract and failure model.
