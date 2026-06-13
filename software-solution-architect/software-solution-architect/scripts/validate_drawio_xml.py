#!/usr/bin/env python3
"""Validate draw.io/diagrams.net XML structure and basic diagram quality."""

from __future__ import annotations

import base64
import re
import sys
import urllib.parse
import xml.etree.ElementTree as ET
import zlib
from pathlib import Path


def local_name(tag: str) -> str:
    return tag.rsplit("}", 1)[-1]


def find_all(root: ET.Element, name: str) -> list[ET.Element]:
    return [el for el in root.iter() if local_name(el.tag) == name]


def decode_compressed_diagram(text: str) -> ET.Element | None:
    payload = (text or "").strip()
    if not payload or payload.startswith("<"):
        return None
    try:
        raw = base64.b64decode(payload)
        inflated = zlib.decompress(raw, -15)
        xml = urllib.parse.unquote(inflated.decode("utf-8"))
        return ET.fromstring(xml)
    except Exception:
        return None


def diagram_models(root: ET.Element) -> list[ET.Element]:
    models = find_all(root, "mxGraphModel")
    if models:
        return models
    decoded: list[ET.Element] = []
    for diagram in find_all(root, "diagram"):
        model = decode_compressed_diagram(diagram.text or "")
        if model is not None and local_name(model.tag) == "mxGraphModel":
            decoded.append(model)
    return decoded


def number(value: str | None) -> float | None:
    try:
        return float(value) if value is not None and value != "" else None
    except ValueError:
        return None


def validate_geometry(cell: ET.Element, page_width: float, page_height: float) -> list[str]:
    errors: list[str] = []
    cell_id = cell.attrib.get("id", "<unknown>")
    geometry = next((child for child in cell if local_name(child.tag) == "mxGeometry"), None)
    if geometry is None:
        return [f"cell {cell_id} missing mxGeometry"]

    if cell.attrib.get("vertex") == "1":
        width = number(geometry.attrib.get("width"))
        height = number(geometry.attrib.get("height"))
        x = number(geometry.attrib.get("x")) or 0
        y = number(geometry.attrib.get("y")) or 0
        if width is None or height is None or width <= 0 or height <= 0:
            errors.append(f"vertex {cell_id} has invalid width/height")
        if x < -100 or y < -100 or x > page_width + 200 or y > page_height + 200:
            errors.append(f"vertex {cell_id} appears outside page bounds")
    elif cell.attrib.get("edge") == "1" and geometry.attrib.get("relative") != "1":
        errors.append(f"edge {cell_id} should use relative geometry")
    return errors


def validate_style(cell: ET.Element) -> list[str]:
    errors: list[str] = []
    cell_id = cell.attrib.get("id", "<unknown>")
    style = cell.attrib.get("style", "")
    if cell.attrib.get("vertex") == "1" and not style:
        errors.append(f"vertex {cell_id} missing style")
    if "shape=image" in style:
        match = re.search(r"(?:^|;)image=([^;]+)", style)
        if not match:
            errors.append(f"image vertex {cell_id} missing image= style value")
        else:
            image_value = urllib.parse.unquote(match.group(1))
            if not (
                image_value.startswith("data:image/")
                or image_value.startswith("https://")
                or image_value.startswith("http://")
                or image_value.startswith("./")
                or image_value.startswith("../")
            ):
                errors.append(f"image vertex {cell_id} has unstable image reference")
    return errors


def validate_model(model: ET.Element) -> list[str]:
    errors: list[str] = []
    page_width = number(model.attrib.get("pageWidth")) or 1600
    page_height = number(model.attrib.get("pageHeight")) or 1000

    cells = find_all(model, "mxCell")
    ids = {cell.attrib.get("id") for cell in cells}
    if "0" not in ids or "1" not in ids:
        errors.append("missing root mxCell ids 0 and 1")

    vertices = [cell for cell in cells if cell.attrib.get("vertex") == "1"]
    edges = [cell for cell in cells if cell.attrib.get("edge") == "1"]
    if not vertices:
        errors.append("missing vertex cells")
    if not edges:
        errors.append("missing edge cells")

    vertex_ids = {cell.attrib.get("id") for cell in vertices}
    for cell in vertices + edges:
        value = cell.attrib.get("value", "").strip()
        cell_id = cell.attrib.get("id", "<unknown>")
        if not value:
            errors.append(f"unlabeled cell: {cell_id}")
        errors.extend(validate_geometry(cell, page_width, page_height))
        errors.extend(validate_style(cell))
        if cell.attrib.get("edge") == "1":
            source = cell.attrib.get("source")
            target = cell.attrib.get("target")
            if source not in vertex_ids or target not in vertex_ids:
                errors.append(f"edge {cell_id} has invalid source/target")
            if not re.search(r"\b(https?|api|event|sync|async|reads|writes|calls|routes|auth|data|traffic|replicates)\b", value, re.I):
                errors.append(f"edge {cell_id} label should include relationship/protocol/data-flow meaning")

    text = " ".join(cell.attrib.get("value", "") for cell in cells)
    for required in ["Title", "Scope", "Legend"]:
        if required.lower() not in text.lower():
            errors.append(f"diagram should include {required} label")
    if not re.search(r"\b(boundary|zone|vpc|vnet|network|tenant|environment|trust)\b", text, re.I):
        errors.append("diagram should include at least one boundary/zone/environment label")
    return errors


def validate(path: Path) -> list[str]:
    try:
        tree = ET.parse(path)
    except ET.ParseError as exc:
        return [f"XML parse error: {exc}"]

    root = tree.getroot()
    errors: list[str] = []
    if local_name(root.tag) != "mxfile":
        errors.append("root element must be <mxfile>")

    if not find_all(root, "diagram"):
        errors.append("missing <diagram>")

    models = diagram_models(root)
    if not models:
        errors.append("missing readable <mxGraphModel>; compressed diagram could not be decoded")
        return errors

    for model in models:
        errors.extend(validate_model(model))
    return errors


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: validate_drawio_xml.py <diagram.drawio-or-xml>")
        return 2

    path = Path(sys.argv[1])
    errors = validate(path)
    if errors:
        print(f"ERROR: {path}")
        for error in errors:
            print(f"  - {error}")
        return 1

    print(f"draw.io XML validation passed: {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
