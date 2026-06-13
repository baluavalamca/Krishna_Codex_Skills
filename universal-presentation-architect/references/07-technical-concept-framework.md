# Technical Concept Framework

## Technical Deck Flow
1. Title
2. Why this topic matters
3. Problem before this concept
4. Simple definition
5. Terminology
6. Core components
7. How it works
8. Architecture/request/data flow
9. Code/config example when relevant
10. Real-world use case
11. Security considerations
12. Scalability/performance
13. Cost/ROI if relevant
14. Limitations/drawbacks
15. Best practices
16. Common mistakes
17. Implementation roadmap
18. Recap
19. Glossary appendix
20. Interview questions with answers appendix
21. Practice task
22. Next module preview when relevant

## Technical Appendix Rule
For technical concept decks, add glossary and interview questions with answers as appendix slides by default unless the user asks for a very short deck or explicitly excludes them.

Keep appendix slides practical:
- Do not interrupt the core teaching narrative.
- Place them after recap, source, or next-step slides when the main story is complete.
- Use official-source terminology for current APIs, SDKs, architecture, cloud, security, or governance topics.
- Keep definitions and answers concise enough to fit without overflow.

## Glossary Slide Standard
- Include 6-12 important terms from the deck.
- Define terms in plain language first, then include technical precision.
- Prefer role-specific vocabulary: architect-level decks should define boundaries, controls, planes, contracts, risks, and lifecycle terms.
- Do not include filler terms that a target audience already knows unless the term has a specific meaning in the concept.
- If a term is preview, deprecated, experimental, or vendor-specific, label that status.

## Interview Q&A Slide Standard
- Include 5-10 questions with direct answers.
- Match the selected role and audience depth.
- For senior architect decks, questions should test trade-offs, boundaries, risks, operations, governance, and production readiness.
- For developer decks, questions should test implementation behavior, failure modes, debugging, security, and best practices.
- For beginner decks, questions should reinforce definitions, examples, and simple reasoning.
- Answers must be useful on the slide itself; do not leave answer-only content only in speaker notes.

## Technical Code Sample Rule
Use code/config samples only for technical concepts where implementation detail improves understanding.

Valid triggers:
- The user provides code, files, APIs, SDKs, CLIs, infrastructure config, schemas, policies, prompts, tools, or deployment details.
- Official documentation includes a short snippet that directly supports the concept.
- The deck teaches an implementation concept where syntax, configuration, or runtime behavior is part of the learning goal.

Do not include code samples when:
- The deck is non-technical, executive-only, strategy-only, or conceptually complete without implementation detail.
- The snippet would be decorative, too long, unsourced, outdated, or unrelated to the requested audience.
- The sample would expose secrets, tokens, private endpoints, customer data, or unsafe commands.

When a sample is illustrative instead of copied from user files or official docs, label it as illustrative and avoid claiming it is vendor-approved behavior.

## Code Slide Standard
- Use a short snippet only; prefer 8-20 meaningful lines.
- Explain purpose, input, output, and runtime context.
- State where it runs: browser, server, CLI, CI/CD, cloud service, SDK callback, config file, or policy layer.
- Use readable monospace sizing and wrapping so code never clips on desktop or mobile.
- Keep the code source-backed when making factual framework/API claims.
- Split complex snippets across multiple slides or move supporting code to notes/appendix.
- Avoid irrelevant boilerplate, generated noise, secrets, placeholders that look real, and commands that could be destructive without context.

## Diagram Types
- Architecture
- Request/response flow
- Data flow
- Sequence
- Component map
- Dependency map
- Control plane vs data plane
- Lifecycle
- Security boundary
- Deployment model
