# MCP Client, Server, and FastMCP Patterns

Use this reference when the request involves Model Context Protocol design at the architecture level.

## Core Distinction

- Host application: the end-user application or agent runtime that coordinates one or more MCP clients.
- MCP client: the protocol component that connects to one MCP server over a transport and performs `initialize`, list, read, and tool-call operations.
- MCP server: the process or service that exposes tools, resources, and prompts to clients.

Do not collapse host, client, and server into one vague "MCP app" unless the system truly embeds all three roles in one process.

## Official MCP SDK vs FastMCP

- Official MCP SDK: use when the user wants protocol-level control, standards alignment, or first-party protocol primitives for clients and servers.
- FastMCP: use when the user wants a Pythonic, higher-level framework for quickly building MCP servers or deterministic MCP clients.

## What FastMCP Can Create

FastMCP can be used to build:

- MCP servers using `FastMCP(...)`
- Programmatic MCP clients using `fastmcp.Client(...)`
- Deterministic local or remote MCP tooling and testing flows

Do not describe FastMCP as "server-only".

## What An MCP Client Usually Does

An MCP client typically:

- Connects to one server over stdio or HTTP
- Initializes the session
- Lists tools, resources, and prompts
- Calls tools
- Reads resources
- Optionally handles roots, logging, sampling, or auth

If the project is an interactive AI app that routes user queries through server tools, make the host/client/server boundaries explicit.

## Topology Patterns

### Host + client + local stdio server

Use when:

- Developer tool
- Local desktop workflow
- CLI integration
- Single-user environment
- Lowest deployment friction matters

### Host + client + remote HTTP MCP server

Use when:

- Shared service
- Centralized operations
- Multi-user deployment
- Authentication, scaling, and observability need to be centralized

### Test harness + deterministic MCP client + local server

Use when:

- You need contract tests
- You are validating tool schemas or behavior
- You want deterministic, explicit tool calls outside an agent loop

FastMCP client is a strong fit here.

## Transport Guidance

- STDIO: best for local integrations, desktop clients, CLI tools, and subprocess-based launch.
- Streamable HTTP: prefer for new networked deployments.
- SSE: legacy transport; avoid for new designs unless compatibility requires it.
- In-memory FastMCP client/server: good for testing and development within one Python process.

## Deliverables To Generate When MCP Is In Scope

- Topology diagram: host, client, server, transports
- Client responsibilities
- Server responsibilities
- Tool/resource/prompt inventory
- Auth and approval model
- Runtime launch commands
- Environment variables and secret handling
- Observability and audit plan
- Contract tests for tool schemas and tool behavior

