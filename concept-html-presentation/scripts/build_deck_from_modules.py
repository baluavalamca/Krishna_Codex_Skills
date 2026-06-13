#!/usr/bin/env python3
"""Build a single-file Reveal.js deck from module artifacts."""

from __future__ import annotations

import argparse
import html
import json
import re
from pathlib import Path


def read_text(path: Path, default: str = "") -> str:
    if not path.exists():
        return default
    return path.read_text(encoding="utf-8", errors="replace")


def escape(text: str) -> str:
    return html.escape(text.strip(), quote=True)


def inline_markdown(text: str) -> str:
    value = escape(text)
    value = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", value)
    value = re.sub(r"`([^`]+)`", r"<code>\1</code>", value)
    return value


def blocks_to_html(markdown: str) -> str:
    lines = markdown.strip().splitlines()
    output: list[str] = []
    list_open = False
    for raw_line in lines:
        line = raw_line.rstrip()
        if not line:
            if list_open:
                output.append("</ul>")
                list_open = False
            continue
        if line.startswith("- "):
            if not list_open:
                output.append("<ul>")
                list_open = True
            output.append(f"<li>{inline_markdown(line[2:])}</li>")
        else:
            if list_open:
                output.append("</ul>")
                list_open = False
            output.append(f"<p>{inline_markdown(line)}</p>")
    if list_open:
        output.append("</ul>")
    return "\n".join(output)


def parse_slides(markdown: str) -> list[dict[str, str]]:
    matches = list(re.finditer(r"(?m)^##\s+Slide:\s+(.+?)\s*$", markdown))
    if not matches:
        title = "Module Summary"
        body = re.sub(r"(?m)^#\s+.+?$", "", markdown).strip()
        return [{"title": title, "body": body}] if body else []

    slides: list[dict[str, str]] = []
    for index, match in enumerate(matches):
        start = match.end()
        end = matches[index + 1].start() if index + 1 < len(matches) else len(markdown)
        slides.append({"title": match.group(1).strip(), "body": markdown[start:end].strip()})
    return slides


def parse_glossary(assessment: str) -> list[tuple[str, str]]:
    terms = []
    for term, definition in re.findall(r"(?m)^\s*[-*]\s+([^:\n]{2,80}):\s+(.+)$", assessment):
        terms.append((term.strip(), definition.strip()))
    return terms


def parse_questions(assessment: str) -> list[tuple[str, str]]:
    questions = []
    pattern = re.compile(
        r"(?ms)^\s*(?:\d+\.|[-*])\s+(.+?\?)\s*(?:\n+Answer:\s*(.+?))?(?=^\s*(?:\d+\.|[-*])\s+.+?\?|\Z)"
    )
    for question, answer in pattern.findall(assessment):
        questions.append((question.strip(), (answer or "Add the researched answer.").strip()))
    return questions


def render_module_sections(root: Path, module: dict[str, object]) -> str:
    title = str(module["title"])
    files = module["files"]
    slides_md = read_text(root / str(files["slides"]))
    diagrams = read_text(root / str(files["diagrams"])).strip()
    assessment = read_text(root / str(files["assessment"]))
    sections = [
        f"""<section>
  <p class="eyebrow">Module {module["id"]}</p>
  <h2>{escape(title)}</h2>
  <p>{escape("Module generated from staged artifacts.")}</p>
</section>"""
    ]

    for slide in parse_slides(slides_md):
        sections.append(
            f"""<section>
  <p class="eyebrow">{escape(title)}</p>
  <h2>{escape(slide["title"])}</h2>
  {blocks_to_html(slide["body"])}
</section>"""
        )

    if diagrams and "Status: Not started" not in diagrams:
        sections.append(
            f"""<section>
  <p class="eyebrow">{escape(title)}</p>
  <h2>Diagram</h2>
  <div class="mermaid">{escape(diagrams)}</div>
  <p class="caption">Generated from {escape(str(files["diagrams"]))}</p>
</section>"""
        )

    glossary = parse_glossary(assessment)
    if glossary:
        terms = "\n".join(
            f'<article class="card" data-term="{escape(term.lower())}"><h3>{escape(term)}</h3><p>{escape(definition)}</p></article>'
            for term, definition in glossary
        )
        sections.append(
            f"""<section>
  <p class="eyebrow">{escape(title)}</p>
  <h2>Glossary</h2>
  <div class="glossary-list" data-glossary>{terms}</div>
</section>"""
        )

    questions = parse_questions(assessment)
    if questions:
        details = "\n".join(
            f'<details class="interview-accordion"><summary>{escape(question)}</summary><p>{escape(answer)}</p></details>'
            for question, answer in questions
        )
        sections.append(
            f"""<section>
  <p class="eyebrow">{escape(title)}</p>
  <h2>Interview Prep</h2>
  <div class="interview-list">{details}</div>
</section>"""
        )

    return "\n".join(sections)


def base_html(topic: str, audience: str, sections: str) -> str:
    return f"""<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{escape(topic)} - Concept Deck</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/theme/black.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1/themes/prism-tomorrow.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1/plugins/toolbar/prism-toolbar.min.css">
  <style>
    :root {{ --bg:#111827; --surface:#182235; --surface-2:#223149; --text:#edf2f7; --muted:#aeb8c8; --accent:#22c55e; --accent-2:#38bdf8; --border:rgba(255,255,255,.14); }}
    html[data-theme="light"] {{ --bg:#f7f7f2; --surface:#fff; --surface-2:#e8eef7; --text:#172033; --muted:#526070; --accent:#047857; --accent-2:#0369a1; --border:rgba(23,32,51,.16); }}
    body {{ background:var(--bg); color:var(--text); }}
    .reveal {{ color:var(--text); font-family:Inter,ui-sans-serif,system-ui,Segoe UI,Arial,sans-serif; }}
    .reveal h1,.reveal h2,.reveal h3 {{ color:var(--text); letter-spacing:0; }}
    .reveal p,.reveal li {{ color:var(--muted); }}
    .toolbar {{ position:fixed; inset:14px 14px auto auto; z-index:20; display:flex; gap:8px; background:var(--surface); border:1px solid var(--border); border-radius:8px; padding:8px; }}
    .toolbar button,.toolbar input {{ border:1px solid var(--border); border-radius:6px; background:var(--surface-2); color:var(--text); min-height:36px; padding:0 10px; font:inherit; }}
    .toolbar input {{ width:min(28vw,260px); }}
    .toolbar button:focus-visible,.toolbar input:focus-visible,summary:focus-visible {{ outline:3px solid color-mix(in srgb,var(--accent-2),transparent 35%); outline-offset:2px; }}
    .reveal .slides section {{ text-align:left; }}
    .card,details,.mermaid {{ border:1px solid var(--border); border-radius:8px; background:var(--surface); padding:18px; box-shadow:0 18px 50px rgba(0,0,0,.16); }}
    .glossary-list {{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; }}
    .eyebrow {{ color:var(--accent); text-transform:uppercase; font-size:.46em; font-weight:800; }}
    .caption {{ font-size:.48em; color:var(--muted); margin-top:10px; }}
    .glossary-list [hidden] {{ display:none; }}
    details {{ margin:12px 0; }}
    summary {{ cursor:pointer; color:var(--text); font-weight:700; }}
    @media (max-width:720px) {{ .toolbar {{ inset:auto 10px 10px 10px; justify-content:space-between; }} .toolbar input {{ width:46vw; }} .glossary-list {{ grid-template-columns:1fr; }} .reveal {{ font-size:26px; }} }}
    @media (prefers-reduced-motion: reduce) {{ * {{ animation:none !important; transition:none !important; scroll-behavior:auto !important; }} }}
  </style>
</head>
<body data-prismjs-copy="Copy">
  <nav class="toolbar" aria-label="Deck tools">
    <button id="theme-toggle" type="button" aria-label="Toggle theme">Theme</button>
    <input id="deck-search" type="search" placeholder="Search slides" aria-label="Search slides">
    <input id="glossary-filter" type="search" placeholder="Glossary" aria-label="Search glossary">
  </nav>
  <div class="reveal"><div class="slides">
    <section><p class="eyebrow">Concept Deck</p><h1>{escape(topic)}</h1><p>{escape(audience)} friendly explanation with architect-level details.</p></section>
    {sections}
  </div></div>
  <script src="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/reveal.js@5/plugin/notes/notes.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/reveal.js@5/plugin/search/search.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/prismjs@1/prism.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/prismjs@1/plugins/toolbar/prism-toolbar.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/prismjs@1/plugins/copy-to-clipboard/prism-copy-to-clipboard.min.js"></script>
  <script>
    const root = document.documentElement;
    document.getElementById("theme-toggle").addEventListener("click", () => {{ root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light"; }});
    document.getElementById("glossary-filter").addEventListener("input", (event) => {{
      const query = event.target.value.toLowerCase();
      document.querySelectorAll("[data-term]").forEach((item) => {{ item.hidden = !item.textContent.toLowerCase().includes(query); }});
    }});
    document.getElementById("deck-search").addEventListener("input", (event) => {{
      const query = event.target.value.toLowerCase();
      document.querySelectorAll(".slides section").forEach((section) => {{ section.dataset.match = section.textContent.toLowerCase().includes(query) ? "true" : "false"; }});
    }});
    Reveal.initialize({{ controls:true, progress:true, hash:true, keyboard:true, plugins:[ RevealNotes, RevealSearch ] }});
    mermaid.initialize({{ startOnLoad:false, securityLevel:"strict", theme:"base" }});
    Reveal.on("ready", () => mermaid.run({{ querySelector: ".mermaid" }}));
    Reveal.on("slidechanged", () => mermaid.run({{ querySelector: ".mermaid" }}));
  </script>
</body>
</html>
"""


def build_deck(root: Path | str) -> Path:
    root = Path(root).resolve()
    manifest_path = root / "manifest.json"
    if not manifest_path.exists():
        raise FileNotFoundError(f"manifest.json not found: {manifest_path}")
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    modules = manifest.get("modules", [])
    if not modules:
        raise ValueError("manifest.json does not contain any modules")
    sections = "\n".join(render_module_sections(root, module) for module in modules)
    output = root / "html" / "index.html"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(base_html(manifest["topic"], manifest.get("audience", "Mixed audience"), sections), encoding="utf-8", newline="\n")
    return output


def main() -> int:
    parser = argparse.ArgumentParser(description="Build html/index.html from manifest module artifacts.")
    parser.add_argument("artifact_dir", help="Artifact directory containing manifest.json and modules/")
    args = parser.parse_args()
    output = build_deck(args.artifact_dir)
    print(f"Deck written: {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
