# Code Explanation Contract

Use this for functions, methods, classes, APIs, SDKs, CLI commands, config files, frameworks, and language concepts.

## Required Explanation Blocks

Cover these blocks when relevant:

- Concept name and version/source context.
- One-line purpose.
- Syntax or call shape.
- Required and optional parameters.
- Parameter types, defaults, constraints, and meaning.
- Inputs, outputs, return values, yielded values, side effects, and exceptions.
- Object/class/module lifecycle.
- Execution flow from caller to result.
- Internal behavior or mental model without inventing unsupported internals.
- Minimal working example.
- Realistic production example.
- Common mistakes.
- Debugging checklist.
- Test strategy.
- Performance, security, reliability, and observability notes.
- Alternatives and when to avoid it.

## API and SDK Rules

- Verify method names, parameter names, return types, examples, and version behavior from official docs whenever possible.
- Do not present memory-derived signatures as confirmed if the API may have changed.
- Separate build-time configuration from runtime input.
- Explain sync/async behavior, streaming, retries, idempotency, limits, authentication, and permissions when relevant.
- Label preview, beta, experimental, deprecated, or region-limited behavior.

## Code Walkthrough Format

Default structure:

1. What the code is doing.
2. Why each import or dependency exists.
3. What each variable represents.
4. What each function/class/method call receives.
5. What each call returns.
6. What happens at runtime.
7. What can fail.
8. How to debug.
9. How to test.
10. How to make it production-ready.

## Tables

Use tables for dense technical details:

- Parameter table: name, type, required, default, meaning, common mistakes.
- Return table: field/value, type, meaning, downstream use.
- Error table: symptom, likely cause, debug command/log, fix.
- Decision table: use when, avoid when, alternative.

## Example Quality

Examples must be:

- small enough to understand
- realistic enough to be useful
- aligned with the user's language, framework, or cloud when known
- source-grounded for current APIs
- explicit about placeholders and secrets

Never hardcode secrets, tokens, passwords, API keys, or private data.
