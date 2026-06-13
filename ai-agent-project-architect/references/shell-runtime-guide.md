# Shell and Runtime Guide

Use this reference whenever the blueprint includes local execution commands, stdio MCP launch instructions, development setup, CI/CD runners, or container entrypoints.

## Principle

PowerShell and Bash are launch environments, not MCP requirements.

Do not assume both are needed. Choose based on the real target:

- Windows local development: PowerShell first
- Linux or macOS local development: Bash first
- Containers: the image entrypoint shell or direct process command
- CI/CD: the shell used by the runner
- Cross-platform product: provide separate command blocks

## When PowerShell Is Enough

Use PowerShell-only guidance when:

- The project is for Windows developers
- The local stdio server is launched from Windows
- Paths, venv activation, or environment setup are Windows-specific

## When Bash Is Enough

Use Bash-only guidance when:

- The project runs on Linux or macOS
- The server is containerized with a Linux base image
- The deployment docs are for cloud VMs, Kubernetes jobs, or Linux CI runners

## When To Provide Both

Provide both PowerShell and Bash when:

- The team is cross-platform
- One environment is Windows local dev and another is Linux production
- The same MCP server may be launched from either shell

## Command Design Rules

- Prefer direct executable invocations over fragile shell wrappers when possible.
- Document working directory requirements.
- Document required environment variables explicitly.
- Document the exact stdio or HTTP transport mode.
- Document whether the runtime is `python`, `uv`, `node`, `npm`, `pnpm`, `bun`, `docker`, `podman`, or another process manager.
- If containerized, provide `docker run` or compose/kubernetes examples instead of pretending shell activation is the runtime.

## MCP-Specific Guidance

For a local stdio server, document:

- Server file or entrypoint
- Runtime command
- Shell example
- Working directory
- Environment variables
- Secret source
- Expected transport
- Validation or smoke-test command

For a remote HTTP server, document:

- Startup command
- Bind host/port
- URL path such as `/mcp`
- Auth requirements
- Reverse proxy or ingress assumptions

## Output Pattern

When shell/runtime instructions are required, generate:

- `PowerShell` command block when Windows applies
- `Bash` command block when Linux/macOS applies
- Separate notes for containers or CI if those differ from developer machines

