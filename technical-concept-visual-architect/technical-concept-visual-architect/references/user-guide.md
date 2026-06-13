# User Guide

Use `$technical-concept-visual-architect` when you want a technical concept explained with code-level accuracy, visual teaching structure, and production-readiness depth before creating a deck, document, diagram, or practice pack.

## Quick Start

```text
Use $technical-concept-visual-architect to explain [concept] for [audience] with [output mode].
```

Good prompts usually include:

- concept name
- language, framework, SDK, cloud, or product
- version if known
- audience level
- output mode
- code snippet or file path when reviewing code
- whether presentation output is needed

## Output Modes

Ask for one of these modes:

- `deep explanation`: beginner-to-architect concept explanation.
- `code walkthrough`: line-by-line or block-by-block code explanation.
- `API parameter table`: inputs, outputs, parameters, return values, defaults, and mistakes.
- `visual storyboard`: slide/module outline with diagram ideas.
- `image prompt pack`: image prompts for concept visuals.
- `practice tasks`: exercises, hints, success criteria, and stretch tasks.
- `code review task`: review checklist, defects, severity, and improved version.
- `production checklist`: security, performance, reliability, observability, support.
- `presentation outline`: organized slide plan.
- `PPTX handoff`: technical package for `concept-ppt-deck` or Presentations.
- `HTML deck handoff`: staged package for `concept-html-presentation`.

## Deep Explanation Examples

```text
Use $technical-concept-visual-architect to explain Python decorators from beginner to architect level. Include syntax, runtime flow, common mistakes, debugging, testing, and when to avoid them.
```

```text
Use $technical-concept-visual-architect to explain Kubernetes Services for a backend developer. Cover ClusterIP, NodePort, LoadBalancer, DNS behavior, troubleshooting, and production support.
```

```text
Use $technical-concept-visual-architect to explain OAuth 2.0 authorization code flow for solution architects. Include actors, token exchange, security risks, sequence diagram, and production checklist.
```

## Code and API Walkthrough Examples

```text
Use $technical-concept-visual-architect to explain LangChain create_agent. Verify current official docs, then explain parameters, return value, runtime invoke flow, tool calling, errors, debugging, and production risks.
```

```text
Use $technical-concept-visual-architect to explain this TypeScript function line by line. Cover input types, output shape, side effects, error handling, tests, and refactoring suggestions:
[paste code]
```

```text
Use $technical-concept-visual-architect to create an API parameter table for OpenAI Responses API tool calling. Include required fields, optional fields, return shape, streaming behavior, and common mistakes.
```

## Presentation Handoff Examples

Use this skill first when you need accurate technical content, then coordinate with presentation skills for the final artifact.

```text
Use $technical-concept-visual-architect with universal-presentation-architect to create a presentation outline for RAG evaluation. Include official-source research, learning flow, diagrams, glossary, interview questions, and production checklist.
```

```text
Use $technical-concept-visual-architect to prepare the technical content package for a PPTX on Kubernetes Ingress. Then hand it off to concept-ppt-deck using the Blue Pencil liquid glass theme from universal-presentation-architect.
```

```text
Use $technical-concept-visual-architect with concept-html-presentation to create a staged HTML learning deck for agent tool calling. Include modules, diagrams, assessment questions, and production support guidance.
```

## Multi-Agent Research Examples

Use multi-agent research for complex topics with independent workstreams.

```text
Use $technical-concept-visual-architect to research Azure API Management with multiple agents: official docs/API behavior, architecture patterns, security, observability, and production support. Then synthesize a presentation-ready explanation.
```

```text
Use $technical-concept-visual-architect to explain RAG systems using parallel research agents for retrieval pipeline, vector database choices, evaluation, security risks, and production troubleshooting. Merge findings into one architect-level learning narrative.
```

```text
Use $technical-concept-visual-architect to prepare a client-ready technical deck outline for MCP servers. Use multiple agents only for independent research areas, preserve citations, and route final presentation design to universal-presentation-architect.
```

## Visual Storyboard and Image Prompt Examples

```text
Use $technical-concept-visual-architect to create a visual storyboard for async/await in JavaScript. Include slide titles, diagram ideas, code panels, runtime flow, and common failure paths.
```

```text
Use $technical-concept-visual-architect to generate image prompts for explaining Docker containers vs virtual machines. Use professional educational infographic style, clear labels, and no fake UI.
```

```text
Use $technical-concept-visual-architect to create a whiteboard-style concept visualization plan for event-driven architecture with producers, brokers, consumers, retries, dead-letter queues, and observability.
```

## Practice and Review Examples

```text
Use $technical-concept-visual-architect to create beginner, developer, and architect-level practice tasks for REST API pagination. Include hints, success criteria, and common mistakes.
```

```text
Use $technical-concept-visual-architect to create a code review task for this FastAPI endpoint. Review correctness, validation, error handling, security, performance, tests, and observability:
[paste code]
```

```text
Use $technical-concept-visual-architect to create 25 interview questions and concise answers for Redis caching, from beginner to production troubleshooting.
```

## Production Review Examples

```text
Use $technical-concept-visual-architect to create a production-readiness checklist for using webhooks. Cover retries, idempotency, signature validation, logging, metrics, alerting, replay, and support runbook.
```

```text
Use $technical-concept-visual-architect to explain what can fail in a message queue consumer and how to detect, debug, recover, and prevent recurrence.
```

```text
Use $technical-concept-visual-architect to compare polling, webhooks, and event streaming for an enterprise integration. Include decision guide, trade-offs, observability, and failure modes.
```

## Recommended Prompt Templates

### Concept Explanation

```text
Use $technical-concept-visual-architect to explain [concept] in [technology/version] for [audience]. Include mental model, syntax/API shape, inputs, outputs, lifecycle, example, debugging, testing, security, performance, production support, and alternatives.
```

### Presentation Preparation

```text
Use $technical-concept-visual-architect to prepare a technical content package for a [PPTX/HTML/PDF] presentation on [concept]. Audience: [audience]. Include official-source research, slide outline, diagrams, code examples, glossary, production checklist, and handoff notes for universal-presentation-architect.
```

### Code Review

```text
Use $technical-concept-visual-architect to review this [language/framework] code. Explain what it does, identify defects, classify severity, improve the code, and add tests plus production observability suggestions:
[paste code]
```

## Expected Result

The skill should return:

- clear concept classification
- source/version context when needed
- beginner-friendly explanation
- code/API details where relevant
- visual structure or presentation handoff when requested
- debugging, testing, security, performance, and support guidance
- assumptions, limitations, and next step
