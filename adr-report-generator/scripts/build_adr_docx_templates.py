from pathlib import Path

from docx import Document
from docx.enum.section import WD_SECTION_START
from docx.enum.table import WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor


SKILL_ROOT = Path(__file__).resolve().parents[1]
ASSETS = SKILL_ROOT / "assets"
OUT = Path.cwd()


def set_cell_shading(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn("w:shd"))
    if shd is None:
        shd = OxmlElement("w:shd")
        tc_pr.append(shd)
    shd.set(qn("w:fill"), fill)


def set_cell_text(cell, text, bold=False, color=None):
    cell.text = ""
    paragraph = cell.paragraphs[0]
    paragraph.alignment = WD_ALIGN_PARAGRAPH.LEFT
    run = paragraph.add_run(text)
    run.bold = bold
    run.font.name = "Aptos"
    run.font.size = Pt(9)
    if color:
        run.font.color.rgb = RGBColor(*color)


def style_table(table):
    table.style = "Table Grid"
    table.autofit = True
    for row_index, row in enumerate(table.rows):
        for cell in row.cells:
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            for paragraph in cell.paragraphs:
                paragraph.paragraph_format.space_after = Pt(3)
                paragraph.paragraph_format.line_spacing = 1.05
            if row_index == 0:
                set_cell_shading(cell, "1F4E5F")
                for paragraph in cell.paragraphs:
                    for run in paragraph.runs:
                        run.font.color.rgb = RGBColor(255, 255, 255)
                        run.bold = True
            else:
                set_cell_shading(cell, "F7F9FB" if row_index % 2 == 0 else "FFFFFF")


def setup_document(title, subtitle):
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Inches(0.65)
    section.bottom_margin = Inches(0.65)
    section.left_margin = Inches(0.72)
    section.right_margin = Inches(0.72)

    styles = doc.styles
    styles["Normal"].font.name = "Aptos"
    styles["Normal"].font.size = Pt(10)
    styles["Normal"].paragraph_format.space_after = Pt(6)
    styles["Normal"].paragraph_format.line_spacing = 1.08

    for style_name, size, color in [
        ("Heading 1", 18, RGBColor(31, 78, 95)),
        ("Heading 2", 13, RGBColor(31, 78, 95)),
        ("Heading 3", 11, RGBColor(73, 95, 105)),
    ]:
        style = styles[style_name]
        style.font.name = "Aptos Display"
        style.font.size = Pt(size)
        style.font.bold = True
        style.font.color.rgb = color
        style.paragraph_format.space_before = Pt(10)
        style.paragraph_format.space_after = Pt(5)

    cover = doc.add_paragraph()
    cover.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cover.paragraph_format.space_after = Pt(2)
    run = cover.add_run(title)
    run.bold = True
    run.font.name = "Aptos Display"
    run.font.size = Pt(22)
    run.font.color.rgb = RGBColor(31, 78, 95)

    sub = doc.add_paragraph()
    sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    sub.paragraph_format.space_after = Pt(14)
    run = sub.add_run(subtitle)
    run.font.name = "Aptos"
    run.font.size = Pt(10)
    run.font.color.rgb = RGBColor(89, 89, 89)

    return doc


def add_metadata_table(doc, lines):
    rows = []
    for line in lines:
        if line.startswith("**") and ":**" in line:
            label, value = line.split(":**", 1)
            rows.append((label.replace("**", "").strip(), value.strip()))
    if not rows:
        return
    table = doc.add_table(rows=1, cols=2)
    hdr = table.rows[0].cells
    set_cell_text(hdr[0], "Field", bold=True, color=(255, 255, 255))
    set_cell_text(hdr[1], "Value", bold=True, color=(255, 255, 255))
    for label, value in rows:
        cells = table.add_row().cells
        set_cell_text(cells[0], label)
        set_cell_text(cells[1], value)
    style_table(table)
    doc.add_paragraph()


def parse_table(lines, index):
    table_lines = []
    while index < len(lines) and lines[index].strip().startswith("|"):
        table_lines.append(lines[index].strip())
        index += 1
    rows = []
    for line in table_lines:
        cells = [cell.strip() for cell in line.strip("|").split("|")]
        if cells and all(set(cell) <= {"-", ":", " "} for cell in cells):
            continue
        rows.append(cells)
    return rows, index


def add_markdown_table(doc, rows):
    if not rows:
        return
    col_count = max(len(row) for row in rows)
    table = doc.add_table(rows=1, cols=col_count)
    for col_index in range(col_count):
        set_cell_text(table.rows[0].cells[col_index], rows[0][col_index] if col_index < len(rows[0]) else "")
    for row in rows[1:]:
        cells = table.add_row().cells
        for col_index in range(col_count):
            set_cell_text(cells[col_index], row[col_index] if col_index < len(row) else "")
    style_table(table)
    doc.add_paragraph()


def add_code_block(doc, code_lines):
    table = doc.add_table(rows=1, cols=1)
    cell = table.rows[0].cells[0]
    set_cell_shading(cell, "F1F4F6")
    paragraph = cell.paragraphs[0]
    paragraph.paragraph_format.space_after = Pt(0)
    for line_index, line in enumerate(code_lines):
        if line_index:
            paragraph.add_run().add_break()
        run = paragraph.add_run(line)
        run.font.name = "Consolas"
        run.font.size = Pt(8.5)
        run.font.color.rgb = RGBColor(40, 40, 40)
    doc.add_paragraph()


def add_paragraph(doc, text):
    if not text:
        return
    text = text.replace("`", "")
    if text.startswith("- [ ]"):
        paragraph = doc.add_paragraph()
        paragraph.add_run(text.replace("- [ ]", "[ ]", 1).strip())
    elif text.startswith("- "):
        paragraph = doc.add_paragraph()
        paragraph.paragraph_format.left_indent = Inches(0.18)
        paragraph.paragraph_format.first_line_indent = Inches(-0.12)
        paragraph.add_run("- " + text[2:].strip())
    elif text[:3].replace(".", "").isdigit() and ". " in text[:5]:
        paragraph = doc.add_paragraph(style="List Number")
        paragraph.add_run(text.split(". ", 1)[1].strip())
    elif text.endswith(":") and len(text) < 80:
        paragraph = doc.add_paragraph()
        run = paragraph.add_run(text)
        run.bold = True
        run.font.color.rgb = RGBColor(73, 95, 105)
    else:
        paragraph = doc.add_paragraph()
        paragraph.add_run(text)


def markdown_to_docx(source_path, output_path, title, subtitle):
    lines = source_path.read_text(encoding="utf-8").splitlines()
    doc = setup_document(title, subtitle)

    metadata_lines = []
    index = 1
    while index < len(lines) and (lines[index].startswith("**") or not lines[index].strip()):
        if lines[index].startswith("**"):
            metadata_lines.append(lines[index])
        index += 1
    add_metadata_table(doc, metadata_lines)

    in_code = False
    code_lines = []
    while index < len(lines):
        raw = lines[index]
        line = raw.strip()

        if line.startswith("```"):
            if in_code:
                add_code_block(doc, code_lines)
                code_lines = []
                in_code = False
            else:
                in_code = True
            index += 1
            continue

        if in_code:
            code_lines.append(raw)
            index += 1
            continue

        if not line:
            index += 1
            continue

        if line.startswith("|"):
            rows, index = parse_table(lines, index)
            add_markdown_table(doc, rows)
            continue

        if line.startswith("# "):
            # Title is already represented on the cover.
            index += 1
            continue
        if line.startswith("## "):
            doc.add_heading(line[3:].strip(), level=1)
        elif line.startswith("### "):
            doc.add_heading(line[4:].strip(), level=2)
        else:
            add_paragraph(doc, line)
        index += 1

    footer = doc.sections[0].footer.paragraphs[0]
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    footer.add_run("ADR template | Generated from reusable Markdown source").font.size = Pt(8)

    doc.save(output_path)


def main():
    markdown_to_docx(
        ASSETS / "ADR_TEMPLATE.md",
        OUT / "ADR_TEMPLATE.docx",
        "Enterprise ADR Template",
        "Full architecture decision record template for high-impact decisions",
    )
    markdown_to_docx(
        ASSETS / "ADR_TEMPLATE_LITE.md",
        OUT / "ADR_TEMPLATE_LITE.docx",
        "Lite ADR Template",
        "Compact architecture decision record template for bounded team decisions",
    )


if __name__ == "__main__":
    main()
