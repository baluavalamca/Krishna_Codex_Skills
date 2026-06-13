# Prompt Templates

Use one image prompt per slide. The prompt must make the slide objective, visual elements, style, and constraints explicit.

## Default Whiteboard Prompt

```text
Create a professional whiteboard teaching infographic for Slide [number]: [slide title].

Concept: [concept]
Audience: fresher/student
Goal: [one clear teaching objective]

Show:
- [visual element 1]
- [visual element 2]
- [visual element 3]
- Optional code sketch if the concept demands it: [3-6 short lines max]

Style:
Clean whiteboard classroom explanation, large readable labels, simple arrows, strong spacing, no crowding, no tiny text, no fake software UI, no fake API names, no invented imports/classes/methods, no decorative clutter.

Composition:
16:9 landscape slide image, one central diagram, 3-5 short labels, clear flow from left to right or top to bottom, safe margins on all sides.
```

## Greenboard Prompt

```text
Create a professional greenboard classroom teaching infographic for Slide [number]: [slide title].

Concept: [concept]
Audience: fresher/student
Goal: [one clear teaching objective]

Show:
- [visual element 1]
- [visual element 2]
- [visual element 3]
- Optional code sketch if the concept demands it: [3-6 short lines max]

Style:
Professor-style greenboard explanation, chalk-like but highly readable labels, simple arrows, strong spacing, no crowding, no tiny text, no fake UI, no fake API names, no invented imports/classes/methods.

Composition:
16:9 landscape slide image, one central diagram with 3-5 short labels. Keep the board clean and uncluttered with safe margins on all sides.
```

## Prompt Quality Checklist

Each prompt must include:

- Slide number and title.
- Concept.
- Audience.
- One teaching goal.
- Exact visual elements.
- Board style.
- Layout direction.
- Text limit.
- Code sample rule when applicable: 3-6 short readable lines max in the image; longer code in `.mdf`.
- Negative constraints.
- 16:9 landscape composition when the output is a presentation image.

## Code-In-Image Prompt Add-On

Use this add-on only when implementation detail improves the visual:

```text
Include one tiny code sketch area with 3-6 short lines max.
The code must be readable at presentation size.
Use pseudocode unless exact current API syntax is source-grounded.
Do not include secrets, tokens, fake APIs, fake imports, or decorative code.
```

## Fallback Diagram Patterns

Use Mermaid when possible.

Flow:

```mermaid
flowchart LR
  A["Input"] --> B["Core Process"]
  B --> C["Output"]
  B --> D["Common Mistake"]
```

Architecture:

```mermaid
flowchart TB
  U["User / Client"] --> A["Application"]
  A --> S["Service Boundary"]
  S --> D["Data / Dependency"]
  S --> O["Observability"]
```

Sequence:

```mermaid
sequenceDiagram
  participant User
  participant Client
  participant Service
  participant Dependency
  User->>Client: Start action
  Client->>Service: Request
  Service->>Dependency: Lookup
  Dependency-->>Service: Result
  Service-->>Client: Response
```

Comparison:

```mermaid
flowchart LR
  A["Option A"] --> A1["Strength"]
  A --> A2["Risk"]
  B["Option B"] --> B1["Strength"]
  B --> B2["Risk"]
```
