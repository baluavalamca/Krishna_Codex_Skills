# draw.io Architecture Diagram Template

## Document Metadata
- Title:
- Version:
- Owner:
- Date:
- Status:
- Reviewers:
- Approvals:

## Purpose and Audience
Generate an editable draw.io/diagrams.net architecture diagram in `.drawio` or `.xml` format. Audience: architects, engineering, security, platform, operations, support, and client stakeholders.

## Input Contract
Requires architecture scope, diagram type, components, responsibilities, technologies, relationships, protocols, boundaries, target layout, and optional icon/component-image assets.

## Output Contract
Produces plain draw.io XML with an `<mxfile>` root. If requested, also produces a Markdown explanation and a component image/icon inventory.

## Requirement and Context Summary
- Diagram goal:
- Diagram type:
- Target audience:
- Editable output file:

## Scope
- In scope:
- Out of scope:

## Stakeholders and Concerns
| Stakeholder | Diagram Concern | Response |
|---|---|---|

## Assumptions, Constraints, and Dependencies
- Assumptions:
- Constraints:
- Dependencies:
- Image/icon dependencies:

## Architecture Views and Diagrams
- draw.io XML page name:
- Diagram title:
- Diagram scope:
- Legend/key:
- Boundaries:

## Template-Specific Content
- Component inventory: name, type, responsibility, technology, owner.
- Relationship inventory: source, target, label, protocol/data/event, direction.
- Boundary inventory: cloud/on-prem zone, environment, trust boundary, tenant, team ownership.
- Visual asset inventory: component, image/icon source, path/data URI, usage, provenance.
- Layout plan: groups, swimlanes, zones, coordinates, color palette.
- draw.io XML source.

## Decisions and Rationale
| Diagram Decision | Rationale | Evidence |
|---|---|---|

## Risks, Gaps, and Open Questions
- Risks:
- Gaps:
- Open questions:

## Validation Checklist
- [ ] XML uses `<mxfile>` root and at least one `<diagram>`.
- [ ] Root cells `0` and `1` exist.
- [ ] Components have labels, types, responsibilities, and technologies where known.
- [ ] Relationships have source, target, direction, label, and protocol/data/event where relevant.
- [ ] Diagram includes title, scope, legend, and boundaries.
- [ ] Component images/icons are stable and documented when used.
- [ ] `scripts/validate_drawio_xml.py` passes.

## Evidence and Source References
- User-provided sources:
- Official sources:
- Assumptions:

## Signoff Criteria
The diagram is accepted when the `.drawio`/XML file opens in diagrams.net/draw.io and reviewers can understand the architecture without losing editability.
