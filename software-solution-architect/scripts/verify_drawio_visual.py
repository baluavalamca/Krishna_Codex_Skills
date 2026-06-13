#!/usr/bin/env python3
"""Perform basic visual/layout checks for draw.io XML diagrams."""

from __future__ import annotations

import argparse
import importlib.util
import xml.etree.ElementTree as ET
from pathlib import Path


def load_xml_validator():
    module_path = Path(__file__).with_name("validate_drawio_xml.py")
    spec = importlib.util.spec_from_file_location("validate_drawio_xml", module_path)
    module = importlib.util.module_from_spec(spec)
    assert spec and spec.loader
    spec.loader.exec_module(module)
    return module


def local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def cells(root: ET.Element):
    return [el for el in root.iter() if local_name(el.tag) == "mxCell"]


def geometry(cell: ET.Element):
    for child in cell:
        if local_name(child.tag) == "mxGeometry":
            return child
    return None


def rect(cell: ET.Element):
    g = geometry(cell)
    if g is None:
        return None
    try:
        return (
            float(g.attrib.get("x", 0)),
            float(g.attrib.get("y", 0)),
            float(g.attrib.get("width", 0)),
            float(g.attrib.get("height", 0)),
        )
    except ValueError:
        return None


def overlap(a, b) -> bool:
    ax, ay, aw, ah = a
    bx, by, bw, bh = b
    if aw <= 0 or ah <= 0 or bw <= 0 or bh <= 0:
        return False
    return ax < bx + bw and ax + aw > bx and ay < by + bh and ay + ah > by


def visual_errors(path: Path) -> list[str]:
    root = ET.parse(path).getroot()
    vertices = [cell for cell in cells(root) if cell.attrib.get("vertex") == "1"]
    content_vertices = [cell for cell in vertices if "swimlane" not in cell.attrib.get("style", "") and "text;" not in cell.attrib.get("style", "")]
    errors: list[str] = []
    if len(content_vertices) < 3:
        errors.append("diagram has too few content components for architecture review")
    rects = []
    for cell in content_vertices:
        r = rect(cell)
        if r:
            rects.append((cell.attrib.get("id", "<unknown>"), r))
    for i, (id_a, rect_a) in enumerate(rects):
        for id_b, rect_b in rects[i + 1 :]:
            if overlap(rect_a, rect_b):
                errors.append(f"components overlap: {id_a} and {id_b}")
    return errors


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("diagram", help="draw.io XML diagram")
    args = parser.parse_args()
    path = Path(args.diagram)

    validator = load_xml_validator()
    errors = list(validator.validate(path))
    errors.extend(visual_errors(path))
    if errors:
        print(f"ERROR: {path}")
        for error in errors:
            print(f"  - {error}")
        return 1
    print(f"draw.io visual verification passed: {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
