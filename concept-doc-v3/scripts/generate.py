"""
generate.py v3 — Dynamic Concept-Generation Document engine.
Renders a 15–25 page LinkedIn-carousel-style concept PDF from an outline JSON.

New in v3:
- 10 new templates: steps, stats, quote, faq, timeline, anatomy, terminal,
  section_divider, agenda, myth_vs_reality
- Auto-insert: 'takeaways' (recap card) and 'glossary' pages right before closing
- Built-in linter: page-overflow estimator, template-variety check, basic spell-check
- --lint flag to validate without rendering
- Slightly larger body type for readability

Author: Bala Krishna Avula
"""
from __future__ import annotations
import argparse, base64, html, json, re, sys
from pathlib import Path
from weasyprint import HTML, CSS

BRAND = {
    "bg":"#FCEDED","card":"#FFFFFF","card_alt":"#FFE9E9",
    "ink":"#0F2A47","ink_soft":"#2f4156",
    "accent":"#8B0F2A","accent_dk":"#6E0B22",
    "good":"#1f9d65","good_bg":"#e6f6ee",
    "bad":"#c13a3a","bad_bg":"#fff0f0",
    "code_bg":"#0E1B2C","code_fg":"#E6EDF3",
    "term_bg":"#0a1628","term_fg":"#cfe9d2","term_prompt":"#7ee787",
    "rule":"#f1d5d5","muted_card":"#f9e8e8",
}

def _esc(s): return html.escape(str(s), quote=False)

def _photo_data_uri(path: Path) -> str:
    data = path.read_bytes()
    mime = {".svg":"image/svg+xml",".png":"image/png",
            ".jpg":"image/jpeg",".jpeg":"image/jpeg"}[path.suffix.lower()]
    return f"data:{mime};base64,{base64.b64encode(data).decode()}"

# ---------------------------------------------------------------------------
# CSS
# ---------------------------------------------------------------------------
def build_css() -> str:
    b = BRAND
    return f"""
    @page {{ size: 1240px 1600px; margin: 0; background: {b['bg']}; }}
    * {{ box-sizing: border-box; }}
    html, body {{ font-family:'Inter','Helvetica Neue',Arial,sans-serif;
        color:{b['ink']}; margin:0; padding:0; font-size:24px;
        line-height:1.5; background:{b['bg']}; -webkit-font-smoothing:antialiased; }}
    .page {{ position:relative; width:1240px; height:1600px;
        page-break-after:always; padding:70px 80px 0 80px;
        background: radial-gradient(circle at 10% 10%, #fde3e3 0, transparent 38%),
                    radial-gradient(circle at 92% 92%, #fde3e3 0, transparent 38%),
                    {b['bg']}; overflow:hidden;
        display:flex; flex-direction:column; }}
    .page:last-of-type {{ page-break-after:auto; }}
    .step-body {{ flex:1; display:flex; flex-direction:column;
        justify-content:flex-start; padding-bottom:108px; min-height:0; }}

    /* Cover */
    .cover {{ padding:80px 90px;
        background:linear-gradient(135deg,#fbe1e1 0%,#fcecec 60%,#fbe1e1 100%); }}
    .cover .frame {{ position:relative; background:#fff8f8;
        border:3px solid {b['accent']}; border-radius:28px;
        padding:90px 70px 70px 70px; height:1440px;
        display:flex; flex-direction:column; align-items:center; justify-content:flex-start; }}
    .cover .badge {{ background:#fff; color:{b['accent']}; font-weight:700;
        font-size:26px; padding:14px 30px; border-radius:999px;
        box-shadow:0 6px 18px rgba(139,15,42,.15);
        margin-bottom:60px; letter-spacing:.3px; }}
    .cover h1 {{ font-size:108px; line-height:1.04; font-weight:900;
        text-align:center; margin:0; color:{b['ink']}; letter-spacing:-2px; }}
    .cover h1 .accent {{ color:{b['accent']}; }}
    .cover .subtitle {{ font-size:34px; color:{b['ink_soft']};
        font-weight:600; margin-top:50px; text-align:center; }}
    .cover .author-photo {{ position:absolute; right:40px; bottom:40px;
        width:340px; height:430px; object-fit:contain; object-position:bottom right; }}
    .cover .author-name {{ position:absolute; left:50px; bottom:60px;
        font-size:24px; color:{b['ink_soft']}; font-weight:600; }}

    /* Step header */
    .header-row {{ display:flex; align-items:center; gap:22px; margin-bottom:24px;
        flex-shrink:0; }}
    .header-col {{ flex:1; min-width:0; }}
    .step-num {{ display:flex; align-items:center; justify-content:center;
        width:84px; height:84px; background:{b['accent']}; color:#fff;
        font-weight:800; font-size:42px; border-radius:18px;
        box-shadow:0 6px 0 {b['accent_dk']}; flex-shrink:0; }}
    .step-tag {{ color:{b['accent']}; font-weight:800; letter-spacing:2px;
        font-size:20px; text-transform:uppercase; margin:0 0 4px 2px; }}
    .step-title {{ font-size:54px; font-weight:900; color:{b['ink']};
        margin:0 0 8px 2px; letter-spacing:-1px; line-height:1.06; }}
    .step-rule {{ height:5px; width:90px; background:{b['accent']};
        border-radius:3px; margin:0 0 0 2px; }}

    .lede {{ font-size:26px; font-weight:700; color:{b['ink']};
        margin:0 0 22px 0; display:flex; gap:14px; align-items:center;
        line-height:1.4; flex-shrink:0; }}
    .lede .ico {{ font-size:30px; line-height:1; color:{b['accent']}; flex-shrink:0; }}
    p {{ margin:0 0 14px 0; color:{b['ink_soft']}; font-size:24px; line-height:1.55; }}

    /* features */
    .feature-list {{ display:flex; flex-direction:column; gap:14px; flex:1; }}
    .feature {{ display:flex; align-items:center; gap:24px; background:{b['card']};
        border-radius:20px; padding:22px 28px; flex:1;
        box-shadow:0 4px 12px rgba(15,42,71,.06); }}
    .feature.alt {{ background:{b['card_alt']}; }}
    .feature .ficon {{ width:60px; height:60px; border-radius:14px;
        background:#f4d4d4; color:{b['accent']}; display:flex;
        align-items:center; justify-content:center; font-size:28px;
        font-weight:800; flex-shrink:0; }}
    .feature .ftext {{ font-size:24px; font-weight:700; color:{b['ink']}; line-height:1.4; }}

    /* callout */
    .callout-wrap {{ display:flex; flex-direction:column; gap:22px; flex:1;
        justify-content:center; }}
    .callout {{ background:{b['card']}; border-radius:22px; padding:50px 50px;
        box-shadow:0 4px 12px rgba(15,42,71,.06);
        font-size:30px; line-height:1.55; color:{b['ink']}; }}
    .callout p {{ font-size:30px; color:{b['ink']}; margin:0 0 24px 0; line-height:1.5; }}
    .callout p:last-child {{ margin-bottom:0; }}
    .check-box {{ background:{b['good_bg']}; border-radius:20px;
        padding:24px 30px; display:flex; align-items:center; gap:18px;
        border-left:6px solid {b['good']}; flex-shrink:0; }}
    .check-box .cmark {{ width:42px; height:42px; border-radius:50%;
        background:{b['good']}; color:#fff; display:flex;
        align-items:center; justify-content:center; font-weight:900;
        font-size:24px; flex-shrink:0; }}
    .check-box .ctext {{ font-size:23px; font-weight:700; color:{b['ink']}; line-height:1.45; }}

    /* code */
    .code-wrap {{ display:flex; flex-direction:column; gap:18px; flex:1;
        justify-content:center; }}
    .code {{ background:{b['code_bg']}; color:{b['code_fg']};
        border-radius:22px; padding:36px 42px;
        font-family:'SF Mono','Menlo','Consolas',monospace;
        font-size:23px; line-height:1.6; white-space:pre-wrap;
        box-shadow:0 4px 12px rgba(15,42,71,.10); }}
    .note-after {{ background:{b['card']}; border-radius:18px;
        padding:22px 28px; color:{b['ink_soft']}; font-size:22px; line-height:1.55;
        border-left:5px solid {b['accent']}; flex-shrink:0; }}

    /* compare */
    .twocol {{ display:flex; gap:22px; flex:1; }}
    .twocol .col {{ flex:1; background:{b['card']}; border-radius:22px;
        padding:30px 30px; box-shadow:0 4px 12px rgba(15,42,71,.06);
        display:flex; flex-direction:column; }}
    .twocol .col.bad {{ background:#fff3f3; border-top:6px solid {b['bad']}; }}
    .twocol .col.good {{ background:#eef9f2; border-top:6px solid {b['good']}; }}
    .twocol h3 {{ font-size:26px; margin:0 0 16px 0; color:{b['ink']}; line-height:1.3;
        font-weight:800; }}
    .twocol ul {{ margin:0; padding-left:22px; flex:1; }}
    .twocol li {{ font-size:22px; color:{b['ink_soft']}; margin-bottom:14px; line-height:1.5; }}

    /* diagram */
    .diagram {{ background:{b['card']}; border-radius:22px; padding:32px;
        box-shadow:0 4px 12px rgba(15,42,71,.06); flex:1;
        display:flex; align-items:center; justify-content:center; }}
    .diagram svg {{ width:100%; height:auto; max-height:100%; }}

    /* table */
    .table-wrap {{ flex:1; display:flex; flex-direction:column; }}
    .ttable {{ width:100%; border-collapse:separate; border-spacing:0;
        background:{b['card']}; border-radius:22px; overflow:hidden;
        box-shadow:0 4px 12px rgba(15,42,71,.06); font-size:22px;
        flex:1; }}
    .ttable th, .ttable td {{ padding:22px 24px; text-align:left;
        vertical-align:middle; border-bottom:1px solid {b['rule']}; line-height:1.45; }}
    .ttable th {{ background:{b['accent']}; color:#fff; font-weight:700; font-size:22px; }}
    .ttable tr:last-child td {{ border-bottom:0; }}
    .ttable td:first-child {{ font-weight:800; color:{b['ink']}; }}

    /* checklist */
    .checklist {{ display:flex; flex-direction:column; gap:10px; flex:1; }}
    .checklist .row {{ display:flex; align-items:center; gap:20px;
        background:{b['card']}; border-radius:18px; padding:20px 28px;
        box-shadow:0 4px 12px rgba(15,42,71,.05); flex:1; }}
    .checklist .row.alt {{ background:{b['card_alt']}; }}
    .checklist .row .b {{ width:36px; height:36px; border-radius:10px;
        background:{b['accent']}; color:#fff; display:flex;
        align-items:center; justify-content:center; font-weight:800;
        font-size:18px; flex-shrink:0; }}
    .checklist .row .t {{ font-size:22px; color:{b['ink']}; line-height:1.45; }}

    /* steps (sequential) */
    .steps-flow {{ display:flex; flex-direction:column; gap:10px; flex:1; }}
    .step-item {{ display:flex; align-items:center; gap:22px;
        background:{b['card']}; border-radius:20px; padding:20px 28px;
        box-shadow:0 4px 12px rgba(15,42,71,.05); position:relative;
        flex:1; }}
    .step-item.alt {{ background:{b['card_alt']}; }}
    .step-item .sn {{ width:54px; height:54px; border-radius:14px;
        background:linear-gradient(135deg,{b['accent']} 0%,{b['accent_dk']} 100%);
        color:#fff; display:flex; align-items:center; justify-content:center;
        font-weight:800; font-size:24px; flex-shrink:0; }}
    .step-item .sb {{ flex:1; min-width:0; }}
    .step-item .st {{ font-size:23px; font-weight:800; color:{b['ink']}; margin-bottom:4px; }}
    .step-item .sd {{ font-size:20px; color:{b['ink_soft']}; line-height:1.5; }}
    .step-arrow {{ display:none; }}

    /* stats */
    .stats-grid {{ display:grid; gap:22px; flex:1;
        grid-template-columns:repeat(3, 1fr); }}
    .stats-grid.s4 {{ grid-template-columns:repeat(2, 1fr); }}
    .stats-grid.s2 {{ grid-template-columns:repeat(2, 1fr); }}
    .stat {{ background:{b['card']}; border-radius:22px;
        padding:40px 30px; text-align:center;
        box-shadow:0 4px 12px rgba(15,42,71,.06);
        display:flex; flex-direction:column; justify-content:center; align-items:center; }}
    .stat .v {{ font-size:96px; font-weight:900; color:{b['accent']};
        letter-spacing:-2px; line-height:1; margin-bottom:14px; }}
    .stat .v.long {{ font-size:64px; letter-spacing:-1px; }}
    .stat .v.xlong {{ font-size:48px; letter-spacing:-.5px; }}
    .stat .l {{ font-size:24px; font-weight:700; color:{b['ink']}; line-height:1.35; }}
    .stat .sl {{ font-size:19px; color:{b['ink_soft']}; margin-top:10px; line-height:1.4; }}

    /* quote */
    .quote-wrap {{ flex:1; display:flex; flex-direction:column; justify-content:center; }}
    .quote {{ background:linear-gradient(135deg,{b['accent']} 0%,{b['accent_dk']} 100%);
        color:#fff; border-radius:24px; padding:80px 70px;
        font-size:36px; line-height:1.4; font-weight:700; font-style:italic;
        text-align:center; position:relative; }}
    .quote::before {{ content:"\\201C"; position:absolute; left:36px; top:-10px;
        font-size:160px; font-style:normal; opacity:.25; line-height:1; }}
    .quote .who {{ display:block; margin-top:32px; font-size:23px;
        font-weight:600; font-style:normal; opacity:.95; }}
    .quote .who .role {{ opacity:.78; font-size:20px; display:block; margin-top:6px; }}

    /* faq */
    .faq {{ display:flex; flex-direction:column; gap:12px; flex:1; }}
    .faq .q {{ background:{b['card']}; border-radius:18px;
        padding:22px 28px; box-shadow:0 4px 12px rgba(15,42,71,.05); flex:1;
        display:flex; flex-direction:column; justify-content:center; }}
    .faq .q.alt {{ background:{b['card_alt']}; }}
    .faq .qh {{ color:{b['accent']}; font-weight:800; font-size:23px; margin-bottom:10px; line-height:1.4; }}
    .faq .qa {{ color:{b['ink_soft']}; font-size:21px; line-height:1.5; }}

    /* timeline */
    .timeline {{ position:relative; padding-left:60px; flex:1;
        display:flex; flex-direction:column; gap:12px; }}
    .timeline::before {{ content:""; position:absolute; left:24px; top:8px; bottom:8px;
        width:4px; background:{b['accent']}; border-radius:2px; }}
    .tl-event {{ position:relative; flex:1;
        background:{b['card']}; border-radius:18px; padding:16px 26px;
        box-shadow:0 4px 12px rgba(15,42,71,.05);
        display:flex; flex-direction:column; justify-content:center; }}
    .tl-event::before {{ content:""; position:absolute; left:-46px; top:50%;
        margin-top:-9px;
        width:18px; height:18px; border-radius:50%; background:{b['accent']};
        border:4px solid #fff; box-shadow:0 0 0 2px {b['accent']}; }}
    .tl-date {{ display:inline-block; background:{b['accent']}; color:#fff;
        padding:4px 14px; border-radius:999px; font-size:18px; font-weight:700;
        letter-spacing:.5px; margin-bottom:6px; align-self:flex-start; }}
    .tl-title {{ font-size:22px; font-weight:800; color:{b['ink']}; margin-bottom:4px; }}
    .tl-body {{ font-size:19px; color:{b['ink_soft']}; line-height:1.4; }}

    /* anatomy */
    .anatomy {{ display:flex; gap:22px; flex:1; align-items:stretch; }}
    .anatomy .pic {{ flex:1.4; background:{b['card']}; border-radius:22px; padding:30px;
        box-shadow:0 4px 12px rgba(15,42,71,.06); position:relative;
        display:flex; align-items:flex-start; justify-content:center;
        overflow:hidden; }}
    .anatomy .pic svg {{ width:100%; height:auto; }}
    .anatomy .legend {{ flex:1; display:flex; flex-direction:column; gap:8px; }}
    .anatomy .lrow {{ display:flex; align-items:center; gap:14px;
        background:{b['card']}; border-radius:14px; padding:12px 18px;
        box-shadow:0 4px 12px rgba(15,42,71,.05); flex:1; }}
    .anatomy .lrow.alt {{ background:{b['card_alt']}; }}
    .anatomy .lnum {{ width:34px; height:34px; border-radius:50%;
        background:{b['accent']}; color:#fff; display:flex;
        align-items:center; justify-content:center; font-weight:800;
        font-size:17px; flex-shrink:0; }}
    .anatomy .ltxt {{ font-size:18px; color:{b['ink']}; line-height:1.4; font-weight:600; }}

    /* terminal */
    .terminal-wrap {{ flex:1; display:flex; flex-direction:column; justify-content:center; }}
    .terminal {{ background:{b['term_bg']}; color:{b['term_fg']};
        border-radius:20px; padding:30px 34px;
        font-family:'SF Mono','Menlo','Consolas',monospace;
        font-size:23px; line-height:1.65;
        box-shadow:0 4px 12px rgba(15,42,71,.10); }}
    .terminal .bar {{ display:flex; gap:8px; margin-bottom:16px; }}
    .terminal .bar i {{ width:12px; height:12px; border-radius:50%; display:inline-block; }}
    .terminal .bar .r {{ background:#ff5f57; }}
    .terminal .bar .y {{ background:#febc2e; }}
    .terminal .bar .g {{ background:#28c940; }}
    .terminal .pf {{ color:{b['term_prompt']}; font-weight:700; }}
    .terminal .cmd {{ color:#e6edf3; }}
    .terminal .out {{ color:#9aa6b6; padding-left:20px; }}

    /* section_divider */
    .divider {{ display:flex; flex-direction:column; align-items:center;
        justify-content:center; text-align:center;
        background:linear-gradient(135deg,#fbe1e1 0%,#fcecec 60%,#fbe1e1 100%);
        padding:0 90px; flex:1; }}
    .divider .pill {{ background:{b['accent']}; color:#fff; padding:14px 40px;
        border-radius:999px; font-weight:800; font-size:24px; letter-spacing:3px;
        margin-bottom:50px; }}
    .divider h1 {{ font-size:120px; font-weight:900; color:{b['ink']};
        line-height:1.05; margin:0 0 30px 0; letter-spacing:-2px; }}
    .divider h1 .accent {{ color:{b['accent']}; }}
    .divider .sub {{ font-size:32px; color:{b['ink_soft']}; font-weight:600;
        max-width:900px; }}

    /* agenda */
    .agenda {{ display:flex; flex-direction:column; gap:10px; flex:1; }}
    .agenda .arow {{ display:flex; align-items:center; gap:24px;
        background:{b['card']}; border-radius:16px; padding:18px 28px;
        box-shadow:0 4px 12px rgba(15,42,71,.05); flex:1; }}
    .agenda .arow.alt {{ background:{b['card_alt']}; }}
    .agenda .an {{ width:46px; height:46px; border-radius:12px;
        background:{b['accent']}; color:#fff; display:flex;
        align-items:center; justify-content:center; font-weight:800;
        font-size:21px; flex-shrink:0; }}
    .agenda .at {{ flex:1; font-size:22px; color:{b['ink']}; font-weight:700; min-width:0; }}
    .agenda .ap {{ color:{b['accent']}; font-weight:800; font-size:19px; }}

    /* myth_vs_reality */
    .mvr {{ display:flex; flex-direction:column; gap:14px; flex:1; }}
    .mvr .pair {{ display:flex; gap:16px; align-items:stretch; flex:1; }}
    .mvr .myth, .mvr .reality {{ flex:1; padding:24px 28px; border-radius:18px;
        box-shadow:0 4px 12px rgba(15,42,71,.05);
        display:flex; flex-direction:column; justify-content:center; }}
    .mvr .myth {{ background:{b['bad_bg']}; border-left:6px solid {b['bad']}; }}
    .mvr .reality {{ background:{b['good_bg']}; border-left:6px solid {b['good']}; }}
    .mvr .lbl {{ font-weight:800; font-size:18px; letter-spacing:1px;
        text-transform:uppercase; margin-bottom:8px; }}
    .mvr .myth .lbl {{ color:{b['bad']}; }}
    .mvr .reality .lbl {{ color:{b['good']}; }}
    .mvr .txt {{ font-size:21px; color:{b['ink']}; line-height:1.45; font-weight:600; }}

    /* takeaways */
    .takeaways {{ display:flex; flex-direction:column; gap:10px; flex:1; }}
    .ta-row {{ display:flex; align-items:center; gap:18px;
        background:{b['card']}; border-radius:18px; padding:20px 28px;
        box-shadow:0 4px 12px rgba(15,42,71,.05);
        border-left:6px solid {b['accent']}; flex:1; }}
    .ta-row.alt {{ background:{b['card_alt']}; }}
    .ta-row .star {{ color:{b['accent']}; font-size:28px; line-height:1; flex-shrink:0; }}
    .ta-row .tx {{ font-size:21px; color:{b['ink']}; line-height:1.5; font-weight:600; }}

    /* glossary */
    .glossary {{ display:flex; flex-direction:column; gap:6px; flex:1; }}
    .gl-row {{ display:grid; grid-template-columns:240px 1fr; gap:18px;
        background:{b['card']}; border-radius:12px; padding:12px 22px;
        box-shadow:0 3px 10px rgba(15,42,71,.04); align-items:center;
        flex:1; }}
    .gl-row.alt {{ background:{b['card_alt']}; }}
    .gl-term {{ font-size:20px; font-weight:800; color:{b['accent']}; }}
    .gl-def  {{ font-size:18px; color:{b['ink_soft']}; line-height:1.45; }}

    /* closing */
    .closing {{ text-align:center;
        background:linear-gradient(135deg,#fbe1e1 0%,#fcecec 60%,#fbe1e1 100%); }}
    .closing .frame {{ background:#fff8f8; border:3px solid {b['accent']};
        border-radius:28px; padding:110px 70px; height:1440px;
        display:flex; flex-direction:column; align-items:center; justify-content:center; }}
    .closing h1 {{ font-size:88px; font-weight:900; color:{b['ink']};
        line-height:1.08; margin:0 0 30px 0; }}
    .closing h1 .accent {{ color:{b['accent']}; }}
    .closing p {{ font-size:28px; color:{b['ink_soft']}; max-width:900px;
        margin:0 auto 18px auto; line-height:1.55; }}
    .closing .cta {{ margin-top:50px; background:{b['accent']}; color:#fff;
        padding:22px 60px; border-radius:999px; font-size:30px;
        font-weight:800; box-shadow:0 8px 0 {b['accent_dk']}; }}

    /* footer */
    .foot {{ position:absolute; left:0; right:0; bottom:0; height:88px;
        background:{b['accent']}; display:flex; align-items:center;
        justify-content:space-between; padding:0 32px; color:#fff;
        font-weight:700; font-size:22px; z-index:1; gap:18px; }}
    .foot .foot-left {{ flex:1; }}
    .foot .foot-right {{ flex:1; text-align:right; }}
    .foot-photo {{ width:60px; height:60px; border-radius:50%;
        object-fit:cover; object-position:top center;
        border:2px solid #fff; flex-shrink:0; background:#fcecec; }}
    """

# ---------------------------------------------------------------------------
# Renderers
# ---------------------------------------------------------------------------
def render_cover(meta, photo_uri):
    return f"""<section class="page cover"><div class="frame">
      <div class="badge">&#10022; {_esc(meta['badge'])}</div>
      <h1>{meta['title_html']}</h1>
      <div class="subtitle">{_esc(meta['subtitle'])}</div>
      <div class="author-name">{_esc(meta['author_line'])}</div>
      <img class="author-photo" src="{photo_uri}"/>
    </div></section>"""

def render_step_header(num, total, title):
    return f"""<div class="header-row">
      <div class="step-num">{num}</div>
      <div class="header-col">
        <div class="step-tag">Step {num} of {total}</div>
        <div class="step-title">{_esc(title)}</div>
        <div class="step-rule"></div>
      </div></div>"""

def render_footer(author_line, photo_uri):
    return f"""<div class="foot">
      <div class="foot-left">{_esc(author_line)}</div>
      <img class="foot-photo" src="{photo_uri}"/>
      <div class="foot-right">Repost to help others in your network</div>
    </div>"""

# Existing 7 templates --------------------------------------------------------
def r_features(p):
    rows = [f'<div class="feature {"alt" if i%2==0 else ""}"><div class="ficon">{_esc(it.get("icon","*"))}</div>'
            f'<div class="ftext">{_esc(it["text"])}</div></div>'
            for i, it in enumerate(p["items"])]
    return f'<div class="feature-list">{"".join(rows)}</div>'

def r_callout(p):
    body = (f"<p>{_esc(p.get('text',''))}</p>" if p.get('text') else "") + \
           "".join(f"<p>{_esc(x)}</p>" for x in p.get("paragraphs", []))
    inner = f'<div class="callout">{body}</div>'
    if p.get("check"):
        inner += f'<div class="check-box"><div class="cmark">&#10003;</div><div class="ctext">{_esc(p["check"])}</div></div>'
    return f'<div class="callout-wrap">{inner}</div>'


def r_code(p):
    inner = f'<div class="code">{html.escape(p["code"])}</div>'
    if p.get("after"):
        inner += f'<div class="note-after">{_esc(p["after"])}</div>'
    return f'<div class="code-wrap">{inner}</div>'


def r_compare(p):
    def col(c, cls):
        items = "".join(f"<li>{_esc(li)}</li>" for li in c["items"])
        return f'<div class="col {cls}"><h3>{_esc(c["title"])}</h3><ul>{items}</ul></div>'
    return f'<div class="twocol">{col(p["left"],"bad")}{col(p["right"],"good")}</div>'

def r_table(p):
    th = "".join(f"<th>{_esc(h)}</th>" for h in p["headers"])
    body = "".join("<tr>"+"".join(f"<td>{_esc(c)}</td>" for c in r)+"</tr>" for r in p["rows"])
    return f'<div class="table-wrap"><table class="ttable"><thead><tr>{th}</tr></thead><tbody>{body}</tbody></table></div>'

def r_checklist(p):
    rows = "".join(f'<div class="row {"alt" if i%2 else ""}"><div class="b">{i+1}</div><div class="t">{it}</div></div>'
                   for i, it in enumerate(p["items"]))
    return f'<div class="checklist">{rows}</div>'

def r_diagram(p):
    return f'<div class="diagram">{p["svg"]}</div>'

# NEW IN V3 -------------------------------------------------------------------
def r_steps(p):
    """sequential numbered steps with arrows between cards"""
    parts = []
    items = p["items"]
    for i, it in enumerate(items):
        cls = "alt" if i % 2 else ""
        parts.append(f'<div class="step-item {cls}"><div class="sn">{it.get("n", i+1)}</div>'
                     f'<div class="sb"><div class="st">{_esc(it["title"])}</div>'
                     f'<div class="sd">{_esc(it.get("body",""))}</div></div></div>')
        if i < len(items) - 1:
            parts.append('<div class="step-arrow">&#8595;</div>')
    return f'<div class="steps-flow">{"".join(parts)}</div>'

def r_stats(p):
    items = p["items"]
    cells = []
    for it in items:
        v = str(it["value"])
        cls = "v"
        if len(v) > 9:  cls = "v xlong"
        elif len(v) > 5: cls = "v long"
        sl = f'<div class="sl">{_esc(it["sublabel"])}</div>' if it.get("sublabel") else ""
        cells.append(f'<div class="stat"><div class="{cls}">{_esc(v)}</div>'
                     f'<div class="l">{_esc(it["label"])}</div>{sl}</div>')
    gridcls = "stats-grid"
    if len(items) == 4: gridcls += " s4"
    elif len(items) == 2: gridcls += " s2"
    return f'<div class="{gridcls}">{"".join(cells)}</div>'


def r_quote(p):
    role = f'<span class="role">{_esc(p.get("role",""))}</span>' if p.get("role") else ""
    return (f'<div class="quote-wrap"><div class="quote">{_esc(p["text"])}'
            f'<span class="who">— {_esc(p["who"])}{role}</span></div></div>')

def r_faq(p):
    rows = "".join(f'<div class="q {"alt" if i%2 else ""}">'
                   f'<div class="qh">{_esc(q["q"])}</div>'
                   f'<div class="qa">{_esc(q["a"])}</div></div>'
                   for i, q in enumerate(p["qas"]))
    return f'<div class="faq">{rows}</div>'

def r_timeline(p):
    rows = "".join(
        f'<div class="tl-event"><div class="tl-date">{_esc(e["date"])}</div>'
        f'<div class="tl-title">{_esc(e["title"])}</div>'
        f'<div class="tl-body">{_esc(e.get("body",""))}</div></div>'
        for e in p["events"])
    return f'<div class="timeline">{rows}</div>'

def r_anatomy(p):
    legend = "".join(f'<div class="lrow {"alt" if i%2 else ""}"><div class="lnum">{c["n"]}</div>'
                     f'<div class="ltxt">{_esc(c["label"])}</div></div>'
                     for i, c in enumerate(p["callouts"]))
    return f'<div class="anatomy"><div class="pic">{p["svg"]}</div><div class="legend">{legend}</div></div>'

def r_terminal(p):
    lines = []
    for ln in p["lines"]:
        if "out" in ln and "cmd" not in ln:
            lines.append(f'<div class="out">{_esc(ln["out"])}</div>')
        else:
            pf = ln.get("prompt", "$")
            lines.append(f'<div><span class="pf">{_esc(pf)}</span> <span class="cmd">{_esc(ln["cmd"])}</span></div>')
            if ln.get("out"):
                lines.append(f'<div class="out">{_esc(ln["out"])}</div>')
    return ('<div class="terminal-wrap"><div class="terminal"><div class="bar"><i class="r"></i><i class="y"></i><i class="g"></i></div>'
            + "".join(lines) + '</div></div>')

def r_section_divider(p):  # whole-page template; called specially
    sub = f'<div class="sub">{_esc(p.get("subtitle",""))}</div>' if p.get("subtitle") else ""
    return f"""<div class="divider">
      <div class="pill">{_esc(p["label"])}</div>
      <h1>{p["title"]}</h1>
      {sub}
    </div>"""

def r_agenda(p):
    rows = "".join(
        f'<div class="arow {"alt" if i%2 else ""}"><div class="an">{it.get("n", i+1)}</div>'
        f'<div class="at">{_esc(it["title"])}</div>'
        + (f'<div class="ap">p.{it["page"]}</div>' if it.get("page") else "")
        + '</div>'
        for i, it in enumerate(p["items"]))
    return f'<div class="agenda">{rows}</div>'

def r_myth(p):
    pairs = "".join(
        f'<div class="pair">'
        f'<div class="myth"><div class="lbl">Myth</div><div class="txt">{_esc(x["myth"])}</div></div>'
        f'<div class="reality"><div class="lbl">Reality</div><div class="txt">{_esc(x["reality"])}</div></div>'
        f'</div>' for x in p["pairs"])
    return f'<div class="mvr">{pairs}</div>'

# Special end-of-deck pages ---------------------------------------------------
def r_takeaways(items):
    rows = "".join(
        f'<div class="ta-row {"alt" if i%2 else ""}"><div class="star">&#9733;</div>'
        f'<div class="tx">{_esc(it)}</div></div>'
        for i, it in enumerate(items))
    return f'<div class="takeaways">{rows}</div>'

def r_glossary(terms):
    rows = "".join(
        f'<div class="gl-row {"alt" if i%2 else ""}">'
        f'<div class="gl-term">{_esc(t["term"])}</div>'
        f'<div class="gl-def">{_esc(t["def"])}</div></div>'
        for i, t in enumerate(terms))
    return f'<div class="glossary">{rows}</div>'

# Dispatch --------------------------------------------------------------------
TEMPLATES = {
    "features": r_features, "callout": r_callout, "code": r_code,
    "compare":  r_compare,  "table":   r_table,   "checklist": r_checklist,
    "diagram":  r_diagram,
    "steps":    r_steps,    "stats":   r_stats,   "quote":     r_quote,
    "faq":      r_faq,      "timeline": r_timeline, "anatomy":  r_anatomy,
    "terminal": r_terminal, "agenda":   r_agenda,  "myth_vs_reality": r_myth,
}

def render_lede(icon, text):
    return f'<div class="lede"><span class="ico">{_esc(icon)}</span><span>{_esc(text)}</span></div>'

def render_step_body(block):
    parts = []
    if block.get("lede"):
        parts.append(render_lede(block.get("lede_icon","*"), block["lede"]))
    t = block["template"]
    if t not in TEMPLATES and t != "section_divider":
        raise ValueError(f"unknown template {t}")
    if t == "section_divider":
        return r_section_divider(block.get("payload", {}))
    parts.append(TEMPLATES[t](block.get("payload", {})))
    return "\n".join(parts)

def render_step_page(num, total, block, footer):
    if block["template"] == "section_divider":
        return f'<section class="page">{render_step_body(block)}</section>'
    return f'<section class="page">{render_step_header(num,total,block["title"])}<div class="step-body">{render_step_body(block)}</div>{footer}</section>'

def render_takeaways_page(num, total, items, footer):
    block = {"title":"Key Takeaways", "lede_icon":"★", "lede":"What to remember when you walk away"}
    return (f'<section class="page">{render_step_header(num,total,block["title"])}'
            f'<div class="step-body">{render_lede(block["lede_icon"], block["lede"])}'
            f'{r_takeaways(items)}</div>{footer}</section>')

def render_glossary_page(num, total, terms, footer):
    block = {"title":"Glossary"}
    return (f'<section class="page">{render_step_header(num,total,block["title"])}'
            f'<div class="step-body">{render_lede("☞", "Quick reference for the key terms used in this guide")}'
            f'{r_glossary(terms)}</div>{footer}</section>')

def render_closing_page(meta):
    return f"""<section class="page closing"><div class="frame">
      <h1>{meta['title_html']}</h1>
      <p>{_esc(meta['line1'])}</p>
      <p>{_esc(meta['line2'])}</p>
      <div class="cta">{_esc(meta['cta'])}</div>
    </div></section>"""

# ---------------------------------------------------------------------------
# Linter
# ---------------------------------------------------------------------------
# Rough estimated content height (px) per template payload — used only to warn
def estimate_height(block):
    t = block["template"]; p = block.get("payload", {})
    base = 280  # header + lede space
    if t == "features":  return base + 95 * len(p["items"])
    if t == "callout":   return base + 220 + (90 if p.get("check") else 0) + 60*len(p.get("paragraphs",[]))
    if t == "code":      return base + 60 + 32 * (p["code"].count("\n")+1) + (90 if p.get("after") else 0)
    if t == "compare":   return base + 80 + 50 * max(len(p["left"]["items"]), len(p["right"]["items"]))
    if t == "table":     return base + 80 + 70 * len(p["rows"])
    if t == "checklist": return base + 90 * len(p["items"])
    if t == "diagram":   return base + 700
    if t == "steps":     return base + 130 * len(p["items"])
    if t == "stats":     return base + 280
    if t == "quote":     return base + 340
    if t == "faq":       return base + 110 * len(p["qas"])
    if t == "timeline":  return base + 150 * len(p["events"])
    if t == "anatomy":   return base + 700
    if t == "terminal":  return base + 60 + 40 * len(p["lines"])
    if t == "agenda":    return base + 80 * len(p["items"])
    if t == "myth_vs_reality": return base + 160 * len(p["pairs"])
    if t == "section_divider": return 0
    return base

def lint(outline):
    issues = []
    PAGE_BUDGET = 1450  # body area px after header + footer
    steps = outline["steps"]
    extras = 2  # cover + closing
    if outline.get("takeaways"): extras += 1
    if outline.get("glossary"):  extras += 1
    total = len(steps) + extras
    if not (15 <= total <= 25):
        issues.append(f"PAGE COUNT: {total} pages (target 15-25)")
    # template variety: no 3 consecutive same
    for i in range(2, len(steps)):
        if (steps[i]["template"] == steps[i-1]["template"] == steps[i-2]["template"]
                and steps[i]["template"] not in ("code",)):  # code can repeat
            issues.append(f"VARIETY: 3 consecutive '{steps[i]['template']}' templates at steps {i-1}-{i+1}")
    # page overflow
    for i, s in enumerate(steps, 1):
        h = estimate_height(s)
        if h > PAGE_BUDGET:
            issues.append(f"OVERFLOW risk on step {i} ('{s['title']}'): est {h}px > {PAGE_BUDGET}px budget")
    return issues

# ---------------------------------------------------------------------------
# Build
# ---------------------------------------------------------------------------
def build_pdf(outline: dict, photo: Path, out: Path) -> Path:
    photo_uri = _photo_data_uri(photo)
    steps = outline["steps"]
    extras = 2 + (1 if outline.get("takeaways") else 0) + (1 if outline.get("glossary") else 0)
    total = len(steps) + extras - 2  # numerator for "Step X of N" excludes cover/close
    # Make total represent total numbered pages (steps + takeaways + glossary)
    numbered_total = len(steps) + (1 if outline.get("takeaways") else 0) + (1 if outline.get("glossary") else 0)

    footer_html = render_footer(outline["meta"]["author_line"], photo_uri)
    pages = [render_cover(outline["cover"], photo_uri)]
    n = 0
    for s in steps:
        n += 1
        pages.append(render_step_page(n, numbered_total, s, footer_html))
    if outline.get("takeaways"):
        n += 1
        pages.append(render_takeaways_page(n, numbered_total, outline["takeaways"], footer_html))
    if outline.get("glossary"):
        n += 1
        pages.append(render_glossary_page(n, numbered_total, outline["glossary"], footer_html))
    pages.append(render_closing_page(outline["closing"]))

    doc = "<html><head><meta charset='utf-8'></head><body>" + "\n".join(pages) + "</body></html>"
    HTML(string=doc, base_url=str(photo.parent)).write_pdf(
        target=str(out), stylesheets=[CSS(string=build_css())])
    return out

def main():
    ap = argparse.ArgumentParser(description="Render a concept-doc PDF from an outline JSON.")
    ap.add_argument("outline", type=Path)
    ap.add_argument("photo",   type=Path, nargs="?")
    ap.add_argument("output",  type=Path, nargs="?")
    ap.add_argument("--lint", action="store_true", help="Validate outline and exit (no render).")
    a = ap.parse_args()
    outline = json.loads(a.outline.read_text())
    issues = lint(outline)
    if issues:
        print("LINT WARNINGS:", file=sys.stderr)
        for i in issues: print("  -", i, file=sys.stderr)
    else:
        print("LINT: clean")
    if a.lint:
        sys.exit(0 if not issues else 1)
    if not (a.photo and a.output):
        print("Need photo + output paths to render.", file=sys.stderr); sys.exit(2)
    p = build_pdf(outline, a.photo, a.output)
    extras = (1 if outline.get("takeaways") else 0) + (1 if outline.get("glossary") else 0)
    total = len(outline["steps"]) + extras + 2
    print(f"OK: wrote {p}  ({p.stat().st_size//1024} KB, {total} pages)")

if __name__ == "__main__":
    main()
