# Core Workflow

## Classify the Request

Identify the concept type before explaining:

- Code primitive: variable, data type, enum, struct, constant.
- Callable unit: function, method, constructor, hook, callback, endpoint.
- Object model: class, object, interface, abstract class, module, namespace, package.
- Platform capability: API, SDK, framework, library, CLI, cloud service, database feature.
- System concept: architecture pattern, design pattern, integration pattern, DevOps, security, observability.
- AI concept: model, agent, tool calling, RAG, vector database, prompt pattern, evaluation, orchestration.

Then classify depth:

- Small: 6-8 focused sections or slides.
- Medium: 10-18 sections or slides.
- Complex: 20-40 sections or slides, grouped into modules.
- Huge framework: split into modules and generate one module at a time unless the user asks for a complete roadmap.

## Select Output Mode

Choose the smallest useful output:

- Explanation: direct structured learning answer.
- Code walkthrough: syntax, execution flow, internals, edge cases, and examples.
- Visual storyboard: slide-by-slide plan with diagrams and image ideas.
- Image prompt pack: source-grounded visual prompts for concept illustrations.
- Practice pack: exercises, review tasks, quizzes, and interview questions.
- Production review: security, performance, reliability, observability, support.
- Presentation handoff: content package for `universal-presentation-architect`, `concept-ppt-deck`, or `concept-html-presentation`.

## Research Gate

Research first when the topic involves:

- APIs, SDKs, libraries, frameworks, cloud services, AI tools, agents, RAG, security, pricing, licensing, support windows, deprecations, or current product behavior.
- A named version, latest/current behavior, preview/beta/experimental features, or a vendor-specific claim.

Source priority:

1. Official documentation.
2. Official API reference.
3. Official GitHub or source repository.
4. Vendor documentation.
5. Standards or RFCs.
6. Trusted engineering sources when primary sources are insufficient.

## Learning Flow

Use this sequence unless the user asks for another structure:

1. One-line meaning.
2. Mental model or analogy.
3. Why it exists and what problem it solves.
4. Where it fits in code or architecture.
5. Syntax or interface.
6. Inputs, outputs, parameters, return values, properties, and lifecycle.
7. Runtime/internal flow.
8. Practical example.
9. Common mistakes and debugging.
10. Testing, performance, security, and production readiness.
11. Alternatives and decision guide.
12. Recap, glossary, and next learning step.

## Presentation Handoff

When a presentation is requested, synthesize a technical content package first:

- audience and depth
- source/version context
- concept map
- slide/module outline
- diagrams needed
- code examples
- production risks
- glossary and interview questions when useful

Then hand off to `universal-presentation-architect` for story arc, theme, visual system, evidence presentation, and QA.
