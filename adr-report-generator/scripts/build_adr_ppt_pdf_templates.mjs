import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const pptxgen = require("pptxgenjs");
const { chromium } = require("playwright");

const __filename = fileURLToPath(import.meta.url);
const SCRIPT_DIR = path.dirname(__filename);
const SKILL_ROOT = path.dirname(SCRIPT_DIR);
const ASSETS = path.join(SKILL_ROOT, "assets");
const OUT = process.cwd();

const COLORS = {
  ink: "1F2933",
  teal: "1F4E5F",
  teal2: "2F6F7E",
  muted: "5B6770",
  line: "D7DEE3",
  soft: "F4F7F9",
  white: "FFFFFF",
  accent: "B85C38",
};

async function launchBrowser() {
  const chromeCandidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  ];
  for (const candidate of chromeCandidates) {
    try {
      await fs.access(candidate);
      return chromium.launch({ headless: true, executablePath: candidate });
    } catch {
      // Try the next known Windows Chrome path.
    }
  }
  return chromium.launch({ headless: true });
}

const fullSlides = [
  {
    title: "Enterprise ADR Template",
    kicker: "Full architecture decision record for high-impact decisions",
    bullets: [
      "Best for cloud infrastructure, security, compliance, cross-team, high-cost, or production-critical decisions.",
      "Records the decision, evidence, trade-offs, risks, rollout plan, rollback path, and validation criteria.",
      "Designed to be defensible for architecture review, audit, SRE, and stakeholder governance.",
    ],
    type: "cover",
  },
  {
    title: "Research Before Writing",
    kicker: "Evidence makes the ADR more than an opinion",
    bullets: [
      "Review official documentation first: vendor docs, standards, limits, pricing, security, reliability, lifecycle status.",
      "Review user-provided documents: requirements, diagrams, policies, logs, incident reports, prior ADRs, cost models.",
      "Separate verified facts from assumptions and document both in the ADR.",
    ],
  },
  {
    title: "Metadata and Boundaries",
    bullets: [
      "Status, Date, Last Validated, Deciders, Stakeholders, Related ADRs, Review Date.",
      "Context explains why the decision is needed.",
      "Out of Scope appears early to prevent stakeholder confusion.",
      "Scope states what the ADR actually decides.",
    ],
  },
  {
    title: "Decision Drivers as Fitness Functions",
    bullets: [
      "Reliability: availability target, recovery target, error budget.",
      "Scalability: peak load, growth target, throughput requirement.",
      "Security and compliance: identity, encryption, audit, SOC 2, HIPAA, PCI, GDPR.",
      "Cost and latency: TCO target, cost-per-transaction, p95/p99 performance.",
    ],
  },
  {
    title: "Options and Trade-Off Matrix",
    bullets: [
      "Compare realistic options, including the preferred option and credible alternatives.",
      "Use clear criteria: reliability, scalability, security, cost, latency, complexity, operability, migration effort, lock-in.",
      "Use the matrix for comparison, then summarize the decisive trade-offs in prose.",
    ],
    table: [
      ["Criteria", "Option A", "Option B", "Option C"],
      ["Reliability", "Low / Med / High", "Low / Med / High", "Low / Med / High"],
      ["Complexity", "Low / Med / High", "Low / Med / High", "Low / Med / High"],
      ["Cost", "Low / Med / High", "Low / Med / High", "Low / Med / High"],
    ],
  },
  {
    title: "Decision and Consequences",
    bullets: [
      "Decision states the selected option and why it was chosen.",
      "Positive consequences capture what becomes easier or stronger.",
      "Negative consequences capture what becomes harder, costlier, or riskier.",
      "Use consequences for long-term architectural effects, not short-term rollout hazards.",
    ],
  },
  {
    title: "Security, Operations, and Cost",
    bullets: [
      "Security: authentication, authorization, data protection, secrets, network exposure, audit requirements.",
      "Operations: monitoring, alerting, logging, incident response, support ownership, runbooks.",
      "Cost: infrastructure, licenses, development effort, operational support, scaling factors, 3-year TCO.",
    ],
  },
  {
    title: "Risks, Rollout, and Rollback",
    bullets: [
      "Risks and mitigations focus on immediate implementation, delivery, and operational hazards.",
      "Migration plan explains phased rollout, lower-environment validation, production deployment, and confirmation steps.",
      "Rollback plan includes trigger conditions, technical recovery, data recovery, owner, communications, and PONR.",
    ],
  },
  {
    title: "Acceptance and Evidence",
    bullets: [
      "Acceptance criteria should be measurable and automatable where possible.",
      "Include CI/CD checks, load tests, security reviews, failure scenario tests, dashboards, alerts, logs, traces, and runbooks.",
      "Evidence Reviewed records official documentation and user-provided sources with the exact facts used.",
    ],
  },
  {
    title: "Diagram Standard",
    bullets: [
      "Use a diagram when the decision changes system structure, data flow, deployment, integration, or runtime behavior.",
      "Default to C4 Container-level for most Full ADRs.",
      "Use System Context for stakeholder boundaries and Component diagrams only when lower-level design matters.",
    ],
  },
  {
    title: "Final Full ADR Sections",
    bullets: [
      "Context, Out of Scope, Scope, Decision Drivers, Assumptions, Options Considered, Trade-off Analysis, Decision.",
      "Consequences, Security and Compliance, Operational Impact, Cost Impact, Risks, Rollout, Rollback.",
      "Acceptance Criteria, Evidence Reviewed, Action Items, Open Questions, Glossary, Architecture Diagram.",
    ],
  },
];

const liteSlides = [
  {
    title: "Lite ADR Template",
    kicker: "Compact decision record for bounded team decisions",
    bullets: [
      "Best for low-risk application or component-level decisions.",
      "Keeps the same discipline without requiring the full enterprise review structure.",
      "Includes Consulted so impacted teams are not surprised by small decisions.",
    ],
    type: "cover",
  },
  {
    title: "When to Use Lite",
    bullets: [
      "Use when impact is limited to one team or one bounded part of the system.",
      "Avoid using Lite for cloud infrastructure, security-sensitive, compliance-sensitive, high-cost, or production-critical decisions.",
      "Escalate to the Full template when the blast radius grows.",
    ],
  },
  {
    title: "Lite Metadata and Context",
    bullets: [
      "Status, Date, Last Validated, Deciders, Consulted, Related ADRs.",
      "Context explains the problem, background, constraints, and why a decision is needed.",
      "Out of Scope protects boundaries even for small decisions.",
    ],
  },
  {
    title: "Lite Decision Core",
    bullets: [
      "Decision Drivers: reliability, security, cost, latency/performance, maintainability.",
      "Options Considered: at least two realistic options with pros and cons.",
      "Decision: selected option, reason, and main trade-off accepted.",
    ],
  },
  {
    title: "Lite Validation",
    bullets: [
      "Consequences capture long-term effects.",
      "Risks and Mitigations capture immediate implementation hazards.",
      "Acceptance Criteria should be testable through review, CI/CD, monitoring, or documentation updates.",
    ],
  },
  {
    title: "Lite Evidence and Actions",
    bullets: [
      "Evidence Reviewed lists the key sources or data used to support the decision.",
      "Action Items define owner, due date, and status.",
      "Keep the document short enough that teams will actually maintain it.",
    ],
  },
];

function addSlideNumber(slide, index, total) {
  slide.addText(`${index}/${total}`, {
    x: 12.45,
    y: 7.08,
    w: 0.7,
    h: 0.2,
    fontFace: "Aptos",
    fontSize: 8,
    color: COLORS.muted,
    align: "right",
    margin: 0,
  });
}

function addDeckSlide(pptx, spec, index, total) {
  const slide = pptx.addSlide();
  slide.background = { color: "FBFCFD" };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.14,
    fill: { color: COLORS.teal },
    line: { color: COLORS.teal },
  });

  if (spec.type === "cover") {
    slide.addText(spec.title, {
      x: 0.65,
      y: 0.75,
      w: 8.8,
      h: 0.7,
      fontFace: "Aptos Display",
      fontSize: 32,
      bold: true,
      color: COLORS.teal,
      margin: 0,
    });
    slide.addText(spec.kicker, {
      x: 0.68,
      y: 1.48,
      w: 8.6,
      h: 0.34,
      fontFace: "Aptos",
      fontSize: 14,
      color: COLORS.muted,
      margin: 0,
    });
    slide.addShape(pptx.ShapeType.rect, {
      x: 0.68,
      y: 2.2,
      w: 0.12,
      h: 3.5,
      fill: { color: COLORS.accent },
      line: { color: COLORS.accent },
    });
    spec.bullets.forEach((b, i) => {
      slide.addText(b, {
        x: 1.05,
        y: 2.2 + i * 0.78,
        w: 7.8,
        h: 0.45,
        fontFace: "Aptos",
        fontSize: 16,
        color: COLORS.ink,
        breakLine: false,
        fit: "shrink",
        margin: 0,
      });
    });
    slide.addText("Reusable ADR artifact package", {
      x: 9.45,
      y: 5.82,
      w: 2.9,
      h: 0.28,
      fontFace: "Aptos",
      fontSize: 11,
      bold: true,
      color: COLORS.teal,
      align: "right",
      margin: 0,
    });
  } else {
    slide.addText(spec.title, {
      x: 0.65,
      y: 0.55,
      w: 8.8,
      h: 0.52,
      fontFace: "Aptos Display",
      fontSize: 24,
      bold: true,
      color: COLORS.teal,
      margin: 0,
    });
    if (spec.kicker) {
      slide.addText(spec.kicker, {
        x: 0.66,
        y: 1.1,
        w: 8.5,
        h: 0.25,
        fontFace: "Aptos",
        fontSize: 11,
        color: COLORS.muted,
        margin: 0,
      });
    }
    const bulletY = spec.table ? 1.38 : 1.55;
    spec.bullets.forEach((b, i) => {
      slide.addShape(pptx.ShapeType.ellipse, {
        x: 0.72,
        y: bulletY + i * 0.62 + 0.09,
        w: 0.09,
        h: 0.09,
        fill: { color: COLORS.accent },
        line: { color: COLORS.accent },
      });
      slide.addText(b, {
        x: 0.95,
        y: bulletY + i * 0.62,
        w: spec.table ? 5.5 : 10.95,
        h: 0.45,
        fontFace: "Aptos",
        fontSize: 13.5,
        color: COLORS.ink,
        fit: "shrink",
        margin: 0,
      });
    });
    if (spec.table) {
      const tableX = 6.72;
      const tableY = 1.55;
      const colW = [1.55, 1.48, 1.48, 1.48];
      spec.table.forEach((row, r) => {
        let x = tableX;
        row.forEach((cell, c) => {
          slide.addShape(pptx.ShapeType.rect, {
            x,
            y: tableY + r * 0.52,
            w: colW[c],
            h: 0.52,
            fill: { color: r === 0 ? COLORS.teal : r % 2 ? COLORS.white : COLORS.soft },
            line: { color: COLORS.line, width: 1 },
          });
          slide.addText(cell, {
            x: x + 0.08,
            y: tableY + r * 0.52 + 0.12,
            w: colW[c] - 0.16,
            h: 0.24,
            fontFace: "Aptos",
            fontSize: 8.8,
            bold: r === 0,
            color: r === 0 ? COLORS.white : COLORS.ink,
            margin: 0,
            fit: "shrink",
          });
          x += colW[c];
        });
      });
    }
  }
  slide.addShape(pptx.ShapeType.line, {
    x: 0.65,
    y: 6.92,
    w: 12.0,
    h: 0,
    line: { color: COLORS.line, width: 1 },
  });
  addSlideNumber(slide, index, total);
}

async function buildPptx(fileName, slides) {
  const pptx = new pptxgen();
  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "Codex";
  pptx.company = "Architecture Documentation";
  pptx.subject = "Reusable Architecture Decision Record template";
  pptx.title = fileName.replace(".pptx", "");
  pptx.lang = "en-US";
  pptx.theme = {
    headFontFace: "Aptos Display",
    bodyFontFace: "Aptos",
    lang: "en-US",
  };
  slides.forEach((slide, i) => addDeckSlide(pptx, slide, i + 1, slides.length));
  await pptx.writeFile({ fileName: path.join(OUT, fileName) });
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function slidesHtml(title, slides) {
  const rendered = slides
    .map((s, i) => {
      const bullets = s.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("");
      const table = s.table
        ? `<table>${s.table
            .map((row, r) => `<tr>${row.map((c) => `<${r === 0 ? "th" : "td"}>${escapeHtml(c)}</${r === 0 ? "th" : "td"}>`).join("")}</tr>`)
            .join("")}</table>`
        : "";
      return `<section class="slide ${s.type === "cover" ? "cover" : ""}" data-index="${i + 1}">
        <div class="topbar"></div>
        <h1>${escapeHtml(s.title)}</h1>
        ${s.kicker ? `<p class="kicker">${escapeHtml(s.kicker)}</p>` : ""}
        <div class="content ${s.table ? "with-table" : ""}">
          <ul>${bullets}</ul>
          ${table}
        </div>
        <footer>${i + 1}/${slides.length}</footer>
      </section>`;
    })
    .join("");
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
  <style>
    body{margin:0;background:#e8edf1;font-family:Aptos,Segoe UI,Arial,sans-serif;color:#1F2933}
    .slide{position:relative;width:1280px;height:720px;background:#fbfcfd;margin:24px auto;box-sizing:border-box;padding:72px 72px 48px;overflow:hidden}
    .topbar{position:absolute;left:0;top:0;width:100%;height:14px;background:#1F4E5F}
    h1{font-family:"Aptos Display",Segoe UI,Arial,sans-serif;color:#1F4E5F;font-size:42px;line-height:1.06;margin:0 0 22px;font-weight:800}
    .cover h1{font-size:58px;margin-top:24px}.kicker{color:#5B6770;font-size:22px;margin:-6px 0 48px}
    ul{list-style:none;margin:0;padding:0;max-width:1040px}.cover ul{border-left:12px solid #B85C38;padding-left:28px;max-width:800px}
    li{font-size:25px;line-height:1.35;margin:0 0 22px;position:relative}.slide:not(.cover) li{padding-left:22px}
    .slide:not(.cover) li:before{content:"";position:absolute;left:0;top:.55em;width:8px;height:8px;border-radius:50%;background:#B85C38}
    .with-table{display:grid;grid-template-columns:1fr 560px;gap:42px;align-items:start}
    .with-table li{font-size:22px}
    table{border-collapse:collapse;width:100%;font-size:18px;background:white;margin-top:8px}th{background:#1F4E5F;color:white;text-align:left}th,td{border:1px solid #D7DEE3;padding:12px 10px}tr:nth-child(odd) td{background:#F4F7F9}
    footer{position:absolute;right:72px;bottom:32px;color:#5B6770;font-size:15px}
    @media print{body{background:white}.slide{margin:0;page-break-after:always}}
  </style></head><body>${rendered}</body></html>`;
}

function markdownToHtml(markdown, title) {
  const lines = markdown.split(/\r?\n/);
  const out = [];
  let inCode = false;
  let inList = false;
  let inTable = false;
  let tableRows = [];

  function closeList() {
    if (inList) {
      out.push("</ul>");
      inList = false;
    }
  }
  function flushTable() {
    if (!inTable) return;
    out.push("<table>");
    tableRows.forEach((row, r) => {
      if (r === 1 && row.every((c) => /^:?-{3,}:?$/.test(c))) return;
      out.push("<tr>" + row.map((cell) => `<${r === 0 ? "th" : "td"}>${escapeHtml(cell)}</${r === 0 ? "th" : "td"}>`).join("") + "</tr>");
    });
    out.push("</table>");
    tableRows = [];
    inTable = false;
  }

  for (const raw of lines) {
    const line = raw.trim();
    if (line.startsWith("```")) {
      flushTable();
      closeList();
      out.push(inCode ? "</pre>" : "<pre>");
      inCode = !inCode;
      continue;
    }
    if (inCode) {
      out.push(escapeHtml(raw));
      continue;
    }
    if (!line) {
      flushTable();
      closeList();
      continue;
    }
    if (line.startsWith("|")) {
      closeList();
      inTable = true;
      tableRows.push(line.slice(1, -1).split("|").map((c) => c.trim()));
      continue;
    }
    flushTable();
    if (line.startsWith("# ")) {
      out.push(`<h1>${escapeHtml(line.slice(2))}</h1>`);
    } else if (line.startsWith("## ")) {
      closeList();
      out.push(`<h2>${escapeHtml(line.slice(3))}</h2>`);
    } else if (line.startsWith("### ")) {
      closeList();
      out.push(`<h3>${escapeHtml(line.slice(4))}</h3>`);
    } else if (line.startsWith("- ")) {
      if (!inList) {
        out.push("<ul>");
        inList = true;
      }
      out.push(`<li>${escapeHtml(line.slice(2))}</li>`);
    } else if (/^\d+\.\s/.test(line)) {
      closeList();
      out.push(`<p>${escapeHtml(line)}</p>`);
    } else {
      closeList();
      out.push(`<p>${escapeHtml(line).replace(/\*\*(.*?):\*\*/g, "<strong>$1:</strong>")}</p>`);
    }
  }
  flushTable();
  closeList();
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
  <style>
    @page{size:A4;margin:16mm 15mm}
    body{font-family:Aptos,Segoe UI,Arial,sans-serif;color:#1F2933;font-size:10.5pt;line-height:1.35}
    h1{font-family:"Aptos Display",Segoe UI,Arial,sans-serif;color:#1F4E5F;font-size:24pt;margin:0 0 12pt}
    h2{font-family:"Aptos Display",Segoe UI,Arial,sans-serif;color:#1F4E5F;font-size:15.5pt;margin:15pt 0 5pt;break-after:avoid}
    h3{color:#2F6F7E;font-size:12pt;margin:10pt 0 4pt;break-after:avoid}
    p{margin:0 0 5pt}ul{margin:0 0 7pt 18pt;padding:0}li{margin:0 0 3pt}
    table{border-collapse:collapse;width:100%;font-size:8.7pt;margin:7pt 0 10pt;break-inside:auto}
    tr{break-inside:avoid}th{background:#1F4E5F;color:white}th,td{border:1px solid #C8D1D8;padding:5pt;text-align:left;vertical-align:top}
    tr:nth-child(odd) td{background:#F4F7F9}pre{font-family:Consolas,monospace;background:#F1F4F6;border:1px solid #D7DEE3;padding:8pt;white-space:pre-wrap;font-size:8.5pt}
  </style></head><body>${out.join("\n")}</body></html>`;
}

async function writeHtmlAndPdf(fileBase, html) {
  const htmlPath = path.join(OUT, `${fileBase}.html`);
  const pdfPath = path.join(OUT, `${fileBase}.pdf`);
  const previewPath = path.join(OUT, `${fileBase}_pdf_preview.png`);
  await fs.writeFile(htmlPath, html, "utf8");
  const browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(htmlPath).href);
  await page.screenshot({ path: previewPath, fullPage: false });
  await page.pdf({ path: pdfPath, printBackground: true, preferCSSPageSize: true });
  await browser.close();
  return { htmlPath, pdfPath, previewPath };
}

async function writeSlidePreviews(fileBase, slides) {
  const htmlPath = path.join(OUT, `${fileBase}_preview.html`);
  const outDir = path.join(OUT, `${fileBase}_slides`);
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(htmlPath, slidesHtml(fileBase, slides), "utf8");
  const browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(htmlPath).href);
  const locators = await page.locator(".slide").all();
  for (let i = 0; i < locators.length; i += 1) {
    await locators[i].screenshot({ path: path.join(outDir, `slide-${String(i + 1).padStart(2, "0")}.png`) });
  }
  await browser.close();
  return { htmlPath, outDir };
}

async function main() {
  await buildPptx("ADR_TEMPLATE.pptx", fullSlides);
  await buildPptx("ADR_TEMPLATE_LITE.pptx", liteSlides);

  await writeSlidePreviews("ADR_TEMPLATE_PPTX", fullSlides);
  await writeSlidePreviews("ADR_TEMPLATE_LITE_PPTX", liteSlides);

  const fullMd = await fs.readFile(path.join(ASSETS, "ADR_TEMPLATE.md"), "utf8");
  const liteMd = await fs.readFile(path.join(ASSETS, "ADR_TEMPLATE_LITE.md"), "utf8");
  await writeHtmlAndPdf("ADR_TEMPLATE", markdownToHtml(fullMd, "Enterprise ADR Template"));
  await writeHtmlAndPdf("ADR_TEMPLATE_LITE", markdownToHtml(liteMd, "Lite ADR Template"));
}

await main();
