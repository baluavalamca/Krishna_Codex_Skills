# draw.io XML and Visual Diagram Reference

Use this when the user asks for draw.io, diagrams.net, `.drawio`, `.xml`, editable architecture diagrams, or visual architecture diagrams with component images/icons.

## Official Basis

- draw.io can export diagramming-tool files as `.xml`.
- Exported XML can be compressed or plain; plain XML is easier to review and generate.
- The draw.io editor can edit diagram XML directly through the diagram source editor.
- PNG and SVG exports can embed XML, but plain `.drawio` or `.xml` is the best editable source handoff.

## Output Format Rules

Prefer one of these outputs:

- `.drawio`: XML file with `<mxfile>` root for diagrams.net/draw.io.
- `.xml`: same draw.io XML content, useful when the user explicitly asks for XML.
- `.png` with embedded XML: only when the user asks for a viewable image that can be reopened in draw.io.
- `.svg` with embedded XML: useful for scalable visual publishing when supported by the target workflow.

For generated source, use plain XML unless compression is explicitly requested.

## Minimum draw.io XML Structure

Use this structure for simple, single-page diagrams:

```xml
<mxfile host="app.diagrams.net">
  <diagram name="Architecture">
    <mxGraphModel dx="1400" dy="900" grid="1" gridSize="10" guides="1" tooltips="1" connect="1" arrows="1" fold="1" page="1" pageScale="1" pageWidth="1600" pageHeight="1000" math="0" shadow="0">
      <root>
        <mxCell id="0"/>
        <mxCell id="1" parent="0"/>
        <!-- vertices and edges -->
      </root>
    </mxGraphModel>
  </diagram>
</mxfile>
```

Every generated vertex should include:

- Stable unique `id`.
- `value` with label and responsibility.
- `style` with shape, fill, stroke, and optional image/icon settings.
- `vertex="1"` and `parent="1"`.
- `mxGeometry` with x/y/width/height and `as="geometry"`.

Every generated relationship should include:

- Stable unique `id`.
- `value` with relationship, protocol, or data/event label.
- `edge="1"` and `parent="1"`.
- `source` and `target` IDs.
- `mxGeometry relative="1" as="geometry"`.

## Architecture Diagram Types

Generate draw.io XML for:

- C4 system context diagrams.
- C4 container diagrams.
- Component diagrams where they add value.
- Deployment diagrams.
- Hybrid connectivity diagrams.
- Data flow diagrams.
- Integration sequence/flow diagrams.
- Security trust-boundary diagrams.
- DR/failover topology diagrams.

## Visual Component Images

When visual diagrams are requested:

- Prefer official cloud/provider icons when available and allowed.
- Use generated component images only for conceptual components, not vendor logos, unless the user provides/approves them.
- Keep images secondary to readable labels. The diagram must still make sense if images fail to load.
- Maintain an asset inventory with component name, image path/source, usage, and license/provenance.
- In draw.io XML, use image shapes only when the asset path or embedded data is stable for the user’s environment.

Example style for an image-backed shape:

```text
shape=image;imageAspect=0;aspect=fixed;verticalLabelPosition=bottom;verticalAlign=top;image=<IMAGE_URL_OR_DATA_URI>;
```

## Layout Rules

- Use swimlanes or containers for cloud accounts/subscriptions, on-prem zones, environments, and trust boundaries.
- Keep lines orthogonal where possible.
- Avoid crossing security boundaries without labels.
- Put protocols on connectors.
- Use consistent colors for user, application, data, infrastructure, security, and external systems.
- Include a legend in the diagram itself.

## Validation Rules

Before delivering XML:

- Run `scripts/validate_drawio_xml.py <file.drawio-or-xml>`.
- Confirm there is an `<mxfile>`, at least one `<diagram>`, an `<mxGraphModel>`, and root cells `0` and `1`.
- Confirm vertices and edges have labels.
- Confirm the diagram includes title, scope, legend, and architecture boundary labels.
