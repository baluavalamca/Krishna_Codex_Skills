# Multi-Agent Research Workflow

Use parallel agents only for complex topics with independent research areas. Do not use multiple agents for small explanations where coordination overhead exceeds value.

## When To Use

Use multiple agents when at least two of these are true:

- The topic spans official API behavior, implementation examples, architecture, security, performance, observability, and production support.
- Current documentation or version behavior must be checked.
- The final output is a client-ready deck, training module, or architecture-level explanation.
- Independent workstreams can be researched without shared state.

Do not use multiple agents when:

- One answer depends sequentially on another.
- The topic is small.
- Agents would all inspect the same narrow source.
- The user asked for a quick answer.

## Default Agent Split

Create focused research briefs:

- Official Docs/API Agent: source-of-truth behavior, versions, signatures, limits, warnings, deprecations.
- Code Examples and Syntax Agent: minimal examples, realistic usage, parameter and return-value walkthroughs.
- Architecture and Integration Agent: system fit, dependencies, lifecycle, data flow, boundaries, alternatives.
- Security, Performance, and Observability Agent: risks, scaling, auth, logging, metrics, traces, testing.
- Production Support Agent: failure modes, incidents, troubleshooting, recovery, prevention.

## Agent Brief Template

Each brief should include:

- topic and exact scope
- source priority
- output format
- version/context to verify
- what not to cover
- citation/source expectations

Expected agent output:

- key findings
- source URLs or local paths
- version/date context
- facts vs inference
- slide-worthy insights
- open questions or conflicts

## Coordinator Duties

The coordinator must:

- merge findings into one coherent explanation
- remove duplicate claims
- resolve source conflicts or label them clearly
- preserve source and version context
- choose the final learning sequence
- decide whether presentation handoff is needed
- keep the final output concise enough for the user's requested format

## Presentation Synthesis

For deck requests, the coordinator produces a content package:

- title and audience
- executive learning promise
- module/slide outline
- evidence notes
- diagrams and visuals needed
- code examples
- production-readiness slides
- glossary and Q&A appendix when useful

Then route to `universal-presentation-architect` for presentation design and QA.
