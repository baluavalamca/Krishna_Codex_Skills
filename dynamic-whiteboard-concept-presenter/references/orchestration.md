# Multi-Agent Orchestration

Use this when the user asks whether the workflow can use multi-agents, parallel agents, threading, async processing, LangGraph, CrewAI, OpenAI Agents SDK, or production orchestration.

## Best Implementation Pattern

Do not treat the skill itself as a runtime that launches agents. A Codex skill should define the architecture, contracts, routing rules, and quality gates. The actual backend or Codex session can then execute the workflow with agents, tools, async tasks, or graph nodes.

Recommended implementation:

```text
FastAPI or app API
  -> Workflow Service
      -> LangGraph StateGraph or equivalent deterministic graph
          -> OpenAI Agents SDK / provider router for specialist agents
          -> asyncio for independent I/O-bound calls
          -> image queue for controlled generation
  -> Storage and cache
```

## Recommended Stack

Use this default unless the user specifies another framework:

- LangGraph for deterministic state graph orchestration, fan-out/fan-in, map-reduce style per-slide work, reducers, checkpoints, and human review points.
- OpenAI Agents SDK for specialist agent definitions, agents-as-tools, handoffs when needed, tool use, guardrails, and tracing.
- Python `asyncio.TaskGroup` for independent LLM calls, web searches, image requests, and VLM QA.
- `ThreadPoolExecutor` only for blocking I/O libraries that do not support async.
- `ProcessPoolExecutor` only for CPU-heavy local image/PDF/video processing.
- CrewAI Flows only when the user specifically prefers crew-style YAML configuration or multiple reusable crews.

## Agent Roles

Use specialist agents only where separation improves quality or latency:

| Agent | Parallel? | Responsibility |
| --- | --- | --- |
| Router Agent | No | Classify concept, audience, depth, and risk. |
| Research Agent | Yes | Gather official or trusted source facts. |
| Fresher Lecturer Agent | Yes | Write beginner explanation, analogy, and step-by-step teaching flow. |
| Solution Architect Agent | Yes | Add boundaries, tradeoffs, risks, dependencies, and decision guidance. |
| Storyboard Agent | Yes | Convert lessons into one-idea-per-slide visual story. |
| Prompt Agent | Yes | Generate per-slide whiteboard/greenboard prompts. |
| Fallback Diagram Agent | Yes | Generate Mermaid or HTML fallback diagrams per slide. |
| Image Generator | Controlled | Generate images lazily, one slide at a time by default; use limited parallelism only when explicitly requested. |
| Vision QA Agent | Controlled | Check each generated image before moving forward. |
| Export Agent | Yes | Prepare PPT, PDF, HTML deck, or carousel package after content is approved. |

## Execution Graph

Use this orchestration shape:

```text
Router
  -> Research fan-out
  -> Fact sheet merge
  -> Parallel teaching agents
       - Fresher Lecturer
       - Solution Architect
       - Storyboard
  -> Slide plan merge
  -> Parallel per-slide prompt and fallback generation
  -> Sequential image queue
  -> Per-image VLM QA
  -> Export fan-out
```

## What To Parallelize

Parallelize independent read/generate tasks:

- Official documentation search across multiple source domains.
- Fresher explanation and architect notes after the fact sheet is ready.
- Storyboard alternatives.
- Per-slide image prompt generation.
- Per-slide Mermaid/HTML fallback generation.
- Export preparation after content is finalized.

## What To Keep Sequential Or Controlled

Keep these single-writer or low-concurrency:

- Router and scope decision.
- Fact-sheet merge and source confidence decision.
- Final slide-plan merge.
- Image generation, default concurrency `1`.
- VLM QA for the current generated image.
- Final artifact compilation.

Image generation may use concurrency `2` only if the user explicitly asks for parallel image generation or accepts higher cost and weaker manual review control. Do not exceed `2` for board images unless a backend queue and VLM QA are in place.

## Concurrency Defaults

For a Python backend, use explicit semaphores:

```python
research_sem = asyncio.Semaphore(4)
llm_sem = asyncio.Semaphore(3)
prompt_sem = asyncio.Semaphore(4)
image_sem = asyncio.Semaphore(1)
vlm_sem = asyncio.Semaphore(1)
export_sem = asyncio.Semaphore(3)
```

For explicit parallel image generation, raise only the image semaphore:

```python
image_sem = asyncio.Semaphore(2)
```

Keep VLM or visual QA controlled so weak images are caught before export.

Use `asyncio.TaskGroup` for structured concurrency. Prefer `TaskGroup` when failure in one sibling should cancel related siblings. Use `asyncio.gather(..., return_exceptions=True)` only when partial results are acceptable and the merge node knows how to score incomplete outputs.

## State Contract

Use typed state. Agents must return payloads; they must not mutate shared state directly.

```python
class ConceptRunState(BaseModel):
    run_id: str
    concept: str
    audience: str = "fresher/student"
    depth: str
    research_required: bool
    sources: list[Source] = []
    fact_sheet: FactSheet | None = None
    lecturer_layer: LessonLayer | None = None
    architect_layer: LessonLayer | None = None
    slides: list[SlidePlan] = []
    prompts: list[SlidePrompt] = []
    fallback_diagrams: list[FallbackDiagram] = []
    image_jobs: list[ImageJob] = []
    qa_results: list[VisualQAResult] = []
    export_options: list[str] = []
```

Use reducers or merge nodes to combine:

- Research chunks into one grounded fact sheet.
- Lecturer, architect, and storyboard outputs into the slide plan.
- Per-slide prompt/fallback outputs into the visual prompt pack.

## Side-Effect Rules

Use single-writer queues for side effects:

- Image generation writes image files.
- Export writes PPT/PDF/HTML/carousel files.
- Storage writes run state.

Every side-effect job needs:

- `run_id`
- `slide_number`
- `node_name`
- `prompt_hash`
- `model`
- `attempt`
- `created_at`

Use idempotency keys:

```text
{run_id}:{slide_number}:{prompt_hash}:{model}:{attempt}
```

## Retry And Fallback

Retries must be node-level, not full-workflow retries.

- Research node: retry transient web/tool failures; fail closed for missing official sources on current technical topics.
- LLM generation nodes: retry schema failures once with stricter structured-output instructions.
- Image node: regenerate once with stricter prompt.
- VLM QA fail: use Mermaid/HTML fallback after one regeneration.
- Export node: retry file rendering errors after validating source content.

## Cost And Rate Limits

Track cost per:

- Concept run.
- Research call.
- Agent generation.
- Slide prompt.
- Image attempt.
- VLM QA attempt.
- Export.

Use token buckets or semaphores per provider/integration. Do not let each agent independently consume quota without a shared limiter.

## Observability

Every run should emit:

- `run_id`
- `trace_id`
- node start/end events
- source URLs used
- model/provider
- token usage
- image attempt count
- QA pass/fail reason
- fallback use
- export result

When using OpenAI Agents SDK, preserve tracing for agent calls, tool calls, handoffs, guardrails, and custom workflow spans unless sensitive-data policy requires disabling or redacting traces.

## Recommended Runtime Boundary

Use a clean architecture boundary:

- API layer: request validation, auth, response shape.
- Workflow layer: graph routing, state transitions, retries, concurrency.
- Agent layer: specialist prompts and structured outputs.
- Tool layer: web search, docs retrieval, image generation, VLM QA, export.
- Storage layer: run state, assets, cache, audit.

Agents should not own business rules. The workflow service decides what runs in parallel, what waits, what retries, and what falls back.

## Decision Guidance

Use LangGraph when:

- The workflow has explicit stages.
- State must be persisted or resumed.
- Fan-out/fan-in and per-slide map-reduce are needed.
- You need deterministic transitions and review gates.

Use OpenAI Agents SDK when:

- You need specialist agents, tools, handoffs, guardrails, and tracing.
- The app owns orchestration and state.
- Agents-as-tools keeps a central coordinator in control.

Use CrewAI when:

- The user wants crew-style configuration.
- YAML-defined agents/tasks are preferred.
- Multiple reusable crews need to be connected in flows.

Avoid pure threading as the main architecture. Threads are an implementation detail for blocking I/O, not the orchestration model.
