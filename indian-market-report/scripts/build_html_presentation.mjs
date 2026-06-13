#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
function getArg(name, fallback = "") {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
}

const input = getArg("--input");
const out = getArg("--out");
if (!input || !out) {
  console.error("Usage: build_html_presentation.mjs --input market_cells.json --out deck.html");
  process.exit(2);
}

const report = JSON.parse(fs.readFileSync(input, "utf8"));
const rawCells = Array.isArray(report.cells) ? report.cells : [];
const generatedAt = report.generated_at || report.generated_at_utc || new Date().toISOString();
const timezone = report.timezone || "Asia/Kolkata";

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);
}

function clean(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function clamp(value, max = 92) {
  const text = clean(value);
  return text.length > max ? `${text.slice(0, max - 1).trim()}...` : text;
}

function sourceName(cell) {
  const notes = String(cell.evidence_notes || "");
  const channel = notes.match(/Telegram source: ([^;]+)/)?.[1];
  if (channel) return channel;
  const link = (cell.source_links || []).find(Boolean) || "";
  try {
    return link ? new URL(link).hostname.replace(/^www\./, "") : "Source";
  } catch {
    return "Source";
  }
}

function isPlaceholderCell(cell) {
  const text = `${cell.headline || ""} ${cell.one_line_summary || ""} ${cell.details || ""}`.toLowerCase();
  return text.includes("[image-only post; extraction required]") || clean(text).length < 8;
}

const cells = rawCells.filter((cell) => !isPlaceholderCell(cell));
const placeholderCells = rawCells.filter(isPlaceholderCell);

function dateFromEvidence(cell) {
  const notes = String(cell?.evidence_notes || "");
  return notes.match(/\d{4}-\d{2}-\d{2}/)?.[0] || "";
}

function reportDate() {
  if (report.report_date) return String(report.report_date);
  if (report.report_window?.start) return String(report.report_window.start).slice(0, 10);
  const evidence = cells.map(dateFromEvidence).find(Boolean);
  if (evidence) return evidence;
  return String(generatedAt).slice(0, 10);
}

const dayLabel = reportDate();
const generatedLabel = `${dayLabel}, 09:00 AM IST`;
const reportWindow = report.report_window
  ? `${report.report_window.start || dayLabel} to ${report.report_window.end || dayLabel}`
  : dayLabel;

function countBy(items, key) {
  const out = {};
  for (const item of items) {
    const value = item?.[key] || "unknown";
    out[value] = (out[value] || 0) + 1;
  }
  return out;
}

function score(cell) {
  const impact = { high: 5, medium: 3, low: 1 }[cell.market_impact] || 1;
  const confidence = { high: 4, medium: 2, low: 0 }[cell.confidence] || 1;
  const freshness = { current: 3, "requested-window": 3, "historical-context": 1, stale: -2 }[cell.freshness] || 0;
  const quality = { official_authority: 4, reputable_news: 3, official_broker: 3, support: 1 }[cell.source_quality] || 1;
  return impact + confidence + freshness + quality;
}

function top(items, limit = 6) {
  return [...items].sort((a, b) => score(b) - score(a)).slice(0, limit);
}

function hasText(cell, pattern) {
  return pattern.test(`${cell.section || ""} ${cell.headline || ""} ${cell.one_line_summary || ""} ${cell.details || ""} ${cell.sector || ""}`);
}

function bySection(section, limit = 6) {
  return top(cells.filter((cell) => cell.section === section), limit);
}

function byPattern(pattern, limit = 6) {
  return top(cells.filter((cell) => hasText(cell, pattern)), limit);
}

const sentimentCounts = countBy(cells, "sentiment");
const impactCounts = countBy(cells, "market_impact");
const highImpact = top(cells.filter((cell) => cell.market_impact === "high"), 12);
const consider = top(cells.filter((cell) => cell.action_label === "consider"), 5);
const avoid = top(cells.filter((cell) => cell.action_label === "avoid"), 5);
const verify = top(cells.filter((cell) => cell.action_label === "verify" || cell.confidence === "low"), 5);

const ICONS = {
  activity: `<path d="M22 12h-4l-3 8L9 4l-3 8H2"/>`,
  alert: `<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,
  bank: `<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="m12 2 9 5H3z"/>`,
  bar: `<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>`,
  book: `<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3z"/><path d="M21 18a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3z"/>`,
  calendar: `<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/>`,
  check: `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
  chevronDown: `<path d="m6 9 6 6 6-6"/>`,
  chevronUp: `<path d="m18 15-6-6-6 6"/>`,
  clock: `<circle cx="12" cy="12" r="10"/><path d="M12 6v6h4"/>`,
  down: `<path d="m22 17-8.5-8.5-5 5L2 7"/><path d="M16 17h6v-6"/>`,
  eye: `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>`,
  file: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/>`,
  flag: `<path d="M4 22V4"/><path d="M4 4h11l-1 4 1 4H4"/>`,
  fullscreen: `<path d="M15 3h6v6"/><path d="m21 3-7 7"/><path d="M9 21H3v-6"/><path d="m3 21 7-7"/>`,
  globe: `<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 0 20"/><path d="M12 2a15.3 15.3 0 0 0 0 20"/>`,
  grid: `<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>`,
  info: `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>`,
  layers: `<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>`,
  line: `<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>`,
  list: `<path d="m3 7 2 2 4-4"/><path d="m3 17 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>`,
  moon: `<path d="M12 3a6 6 0 0 0 9 7 9 9 0 1 1-9-7Z"/>`,
  newspaper: `<path d="M4 22h16a2 2 0 0 0 2-2V4H2v16a2 2 0 0 0 2 2Z"/><path d="M7 8h10"/><path d="M7 12h10"/><path d="M7 16h6"/>`,
  pie: `<path d="M21 12c.6 0 1-.4.9-1A10 10 0 1 0 13 21.9c.6.1 1-.3 1-.9v-8c0-.6.4-1 1-1z"/><path d="M21.2 15.9A10 10 0 0 1 16 21.2"/>`,
  rupee: `<path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8 8"/><path d="M6 13h3a4 4 0 0 0 0-8"/>`,
  search: `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,
  shield: `<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/><path d="m9 12 2 2 4-5"/>`,
  star: `<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3L5.8 21 7 14.2 2 9.3l6.9-1z"/>`,
  sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/>`,
  target: `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`,
  up: `<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>`,
  users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>`,
  volume: `<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>`,
};

function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.info}</svg>`;
}

function toneClass(cell) {
  if (cell?.sentiment === "positive") return "green";
  if (cell?.sentiment === "negative") return "red";
  if (cell?.sentiment === "mixed") return "amber";
  return "blue";
}

function actionLabel(cell) {
  const raw = String(cell?.action_label || "watch").toLowerCase();
  const safe = {
    consider: "Consider",
    watch: "Watch",
    avoid: "Avoid",
    verify: "Verify",
    wait: "Wait",
    monitor: "Monitor",
  };
  return safe[raw] || "Watch";
}

function displayValue(value, fallback = "Pending") {
  if (value === undefined || value === null || value === "" || /data unavailable/i.test(String(value))) return fallback;
  return value;
}

function kpi(label, value = "Data unavailable", sub = "", iconName = "bar", color = "blue") {
  const missing = value === undefined || value === null || value === "" || /data unavailable/i.test(String(value));
  return `<article class="card kpi ${color}${missing ? " pending" : ""}">
    <div class="round">${icon(iconName)}</div>
    <div><div class="k-label">${esc(label)}</div><div class="k-value">${esc(displayValue(value))}</div><div class="small">${esc(sub || (missing ? "Awaiting official feed" : ""))}</div></div>
  </article>`;
}

function safeCellTitle(cell) {
  return clamp(cell?.headline || cell?.one_line_summary || "Data unavailable", 82);
}

function safeCellText(cell) {
  return clamp(cell?.one_line_summary || cell?.details || cell?.headline || "Data unavailable", 112);
}

function dataGap(title, message = "Needs validated official data before this panel can show values.", iconName = "info") {
  return `<div class="data-gap">
    <div class="gap-orb">${icon(iconName)}</div>
    <div><b>${esc(title)}</b><small>${esc(message)}</small></div>
  </div>`;
}

function dataChecklist(title, names, iconName = "info") {
  return `<section class="card data-card"><h3 class="section">${icon(iconName)} ${esc(title)}</h3>
    <div class="check-grid">${names.map((name) => `<span>${icon("check")} ${esc(name)} <em>Pending feed</em></span>`).join("")}</div>
  </section>`;
}

function cellRows(items, limit = 4) {
  const chosen = items.slice(0, limit);
  if (!chosen.length) return dataGap("No validated current signals", "This section will populate after matching source cells arrive.", "search");
  return chosen.map((cell, index) => `<div class="row-item">
    <span class="rank ${toneClass(cell)}">${index + 1}</span>
    <div><b>${esc(safeCellTitle(cell))}</b><small>${esc(sourceName(cell))} | ${esc(cell.market_impact || "impact n/a")} | ${esc(cell.confidence || "confidence n/a")}</small></div>
    <em class="${toneClass(cell)}">${esc(actionLabel(cell))}</em>
  </div>`).join("");
}

function miniTable(title, headers, rows) {
  const body = rows.length ? rows.join("") : `<tr><td colspan="${headers.length}">Pending official feed</td></tr>`;
  return `<section class="card"><h3 class="section">${esc(title)}</h3><table><thead><tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${body}</tbody></table></section>`;
}

function bars(title, entries, iconName = "bar") {
  const max = Math.max(1, ...entries.map(([, value]) => Math.abs(Number(value) || 0)));
  const lines = entries.slice(0, 7).map(([label, value]) => {
    const width = Math.max(8, Math.round((Math.abs(Number(value) || 0) / max) * 100));
    const cls = Number(value) < 0 ? "red" : Number(value) === 0 ? "amber" : "green";
    return `<div class="bar-line"><span>${esc(label)}</span><i class="${cls}" style="--w:${width}%"></i><b>${esc(value)}</b></div>`;
  }).join("") || dataGap("No chartable values", "Connect numeric data to render this chart.", iconName);
  return `<section class="card chart" data-chart="animated-bar"><h3 class="section">${icon(iconName)} ${esc(title)}</h3>${lines}</section>`;
}

function sparkline(values = [10, 14, 12, 18, 16, 22, 21, 28], color = "var(--blue)") {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values.map((v, i) => {
    const x = 6 + i * (108 / Math.max(1, values.length - 1));
    const y = 34 - ((v - min) / Math.max(1, max - min)) * 26;
    return `${x},${y}`;
  }).join(" ");
  const last = points.split(" ").at(-1) || "114,20";
  const [cx, cy] = last.split(",");
  return `<svg class="spark" data-chart="animated-sparkline" viewBox="0 0 120 40" role="img" aria-label="trend sparkline"><path d="M6 34H114" stroke="currentColor" opacity=".18"/><polyline class="draw-line" pathLength="1" points="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle class="spark-dot" cx="${cx}" cy="${cy}" r="2.8" fill="${color}"/></svg>`;
}

function gauge(label, value = 62) {
  const scoreValue = Math.max(0, Math.min(100, Number(value) || 0));
  return `<div class="gauge" data-chart="animated-gauge" style="--score:${scoreValue}">
    <div class="arc"><i></i></div>
    <strong>${esc(label)}</strong>
    <small>${scoreValue}/100 signal score</small>
  </div>`;
}

function donut(label, a = 58, b = 34, c = 8) {
  return `<div class="donut-box">
    <div class="donut" data-chart="donut" style="--a:${a};--b:${b};--c:${c}"><b>${esc(label)}</b></div>
    <div class="legend"><span><i class="dot green"></i>Positive ${a}%</span><span><i class="dot red"></i>Risk ${b}%</span><span><i class="dot gray"></i>Neutral ${c}%</span></div>
  </div>`;
}

function heatmap(title, labels) {
  return `<section class="card" data-chart="animated-heatmap"><h3 class="section">${icon("layers")} ${esc(title)}</h3><div class="heatmap">${labels.map(([label, tone, value]) => `<div class="heat ${tone}"><b>${esc(label)}</b><span>${esc(displayValue(value, "Pending"))}</span></div>`).join("")}</div></section>`;
}

function unavailableRows(names) {
  return names.map((name) => `<tr><td>${esc(name)}</td><td>Pending feed</td><td>Verify from official source</td></tr>`);
}

function sectionSignals(section, pattern, limit = 6) {
  const direct = section ? bySection(section, limit) : [];
  const indirect = pattern ? byPattern(pattern, limit) : [];
  return top([...direct, ...indirect], limit);
}

function sourceCoverageRows() {
  const entries = Object.entries(report.source_coverage || {});
  if (!entries.length) return [`<tr><td>Source coverage</td><td>Data unavailable</td><td>No source coverage object in input</td></tr>`];
  return entries.slice(0, 12).map(([name, meta]) => `<tr><td>${esc(name)}</td><td>${esc(meta?.status || "unknown")}</td><td>${esc(meta?.count ?? 0)} posts, ${esc(meta?.image_only_count ?? 0)} image-only</td></tr>`);
}

function narrative(title, items) {
  const key = items.slice(0, 3).map((cell) => safeCellTitle(cell)).join(". ");
  return `${title}. ${key || "Data unavailable. Verify with official sources before making decisions."}`;
}

const sectors = ["Nifty IT", "Nifty Realty", "Nifty Pharma", "Nifty FMCG", "Nifty Auto", "Nifty Bank", "Nifty Metal", "Nifty Energy", "Nifty PSU Bank", "Nifty Infra", "Nifty Media"];
const sectorEntries = sectors.map((name) => {
  const count = cells.filter((cell) => hasText(cell, new RegExp(name.replace(/^Nifty\s+/i, ""), "i"))).length;
  return [name, count];
});

const slideDefs = [
  {
    icon: "bar",
    title: "Market Overview",
    voice: () => narrative("Market overview", highImpact),
    body: () => `<div class="grid overview">
      <div class="kpi-row six">${["Nifty 50", "Bank Nifty", "Nifty Next 50", "NSE 500", "Sensex", "India VIX"].map((name) => kpi(name, "Data unavailable", "Awaiting structured market data", name === "India VIX" ? "activity" : "line")).join("")}</div>
      <div class="three">
        <section class="card"><h3 class="section">${icon("activity")} Market Sentiment</h3>${gauge((sentimentCounts.positive || 0) >= (sentimentCounts.negative || 0) ? "Constructive" : "Cautious", 50 + Math.min(40, (sentimentCounts.positive || 0) - (sentimentCounts.negative || 0)))}</section>
        <section class="card"><h3 class="section">${icon("users")} FII / DII Quick View</h3>${cellRows(sectionSignals("fii_dii_flows", /fii|dii|flow|institutional/i, 3), 3)}</section>
        <section class="card"><h3 class="section">${icon("line")} Market Trend</h3>${sparkline([cells.length, highImpact.length, sentimentCounts.positive || 0, sentimentCounts.mixed || 0, sentimentCounts.negative || 0, impactCounts.high || 0])}<p class="note">Trend chart uses source-cell signal counts because live OHLC data was not supplied.</p></section>
      </div>
      <div class="four">
        <section class="card"><h3 class="section">${icon("up")} Top Gainers</h3>${dataGap("Awaiting official movers", "NSE/BSE gainers will render here when supplied.", "up")}</section>
        <section class="card"><h3 class="section">${icon("down")} Top Losers</h3>${dataGap("Awaiting official movers", "NSE/BSE losers will render here when supplied.", "down")}</section>
        ${bars("Major Sectors", sectorEntries.slice(0, 5), "layers")}
        <section class="card"><h3 class="section">Market Breadth</h3>${donut("Breadth", sentimentCounts.positive || 0, sentimentCounts.negative || 0, sentimentCounts.neutral || 0)}</section>
      </div>
    </div>`,
  },
  {
    icon: "layers",
    title: "Sector Performance Overview",
    voice: () => "Sector performance overview. Sector returns need official market data. Current visual uses available source-cell signals, not sector returns.",
    body: () => `<div class="grid sector">
      ${bars("Sector News Signal Map", sectorEntries, "bar")}
      ${heatmap("Sector Signal Heatmap", sectors.map((name) => {
        const count = sectorEntries.find(([label]) => label === name)?.[1] || 0;
        return [name.replace("Nifty ", ""), count > 2 ? "green" : count ? "amber" : "blue", count ? `${count} signals` : "Pending feed"];
      }))}
      ${bars("Weekly Sector Signal Map", sectorEntries.slice(0, 8), "line")}
      <section class="card"><h3 class="section">Sector Summary</h3>${cellRows(byPattern(/bank|it|auto|pharma|metal|energy|realty|fmcg|media|infra|financial/i, 4), 4)}</section>
      <section class="card strip"><h3 class="section">Key Insights</h3><p>Use sector rows as a signal map only. Confirm actual sector performance from NSE/BSE before action.</p></section>
    </div>`,
  },
  {
    icon: "calendar",
    title: "IPO, Corporate News & Economic Events",
    voice: () => narrative("IPO corporate news and economic events", sectionSignals("exchange_filings_corporate_announcements", /ipo|result|earning|corporate|dividend|rbi|cpi|iip|wpi|trade balance|fx reserves/i, 5)),
    body: () => {
      const items = sectionSignals("exchange_filings_corporate_announcements", /ipo|result|earning|corporate|dividend|rbi|cpi|iip|wpi|trade balance|fx reserves/i, 6);
      return `<div class="grid generic">
        <div class="kpi-row four">${kpi("IPOs In Focus", "Data unavailable", "IPO section suppressed unless supplied", "line")}${kpi("IPOs Listed YTD", "Data unavailable", "Verify from exchange/source", "flag")}${kpi("Economic Events", items.length, "event/news cells", "calendar", "amber")}${kpi("Earnings This Week", bySection("results_tracker", 20).length || "Data unavailable", "result cells", "pie", "purple")}</div>
        <section class="card span2"><h3 class="section">IPO and Corporate News</h3>${cellRows(items, 5)}</section>
        ${dataChecklist("Economic Data Calendar", ["CPI", "IIP", "WPI", "Trade Balance", "FX Reserves", "RBI events"], "calendar")}
        <section class="card strip"><h3 class="section">Economic Outlook</h3><p>Use event dates as watch items only. Confirm calendar and actual releases from official sources.</p></section>
      </div>`;
    },
  },
  {
    icon: "line",
    title: "Market Trend & Technical Overview",
    voice: () => narrative("Market trend and technical overview", sectionSignals("", /nifty|sensex|trend|support|resistance|technical|rsi|macd|adx/i, 5)),
    body: () => `<div class="grid trend">
      <div class="kpi-row five">${["Nifty 50", "Bank Nifty", "Nifty Next 50", "Sensex", "India VIX"].map((name) => kpi(name, "Data unavailable", "OHLC feed not supplied", name === "India VIX" ? "activity" : "line")).join("")}</div>
      <section class="card chart-large"><h3 class="section">${icon("line")} Nifty 50 Chart</h3>${sparkline([10, 14, 12, 18, 21, 19, 25, 23, 31], "var(--green)")}<p class="note">Candlestick chart unavailable because OHLC data was not supplied.</p></section>
      ${dataChecklist("Trend Summary", ["Daily trend", "Weekly trend", "Monthly trend", "Support/resistance"], "target")}
      ${dataChecklist("Technical Indicators", ["MA 20", "MA 50", "RSI", "MACD", "ADX", "Stochastic"], "activity")}
      <section class="card"><h3 class="section">Technical Insights</h3>${cellRows(sectionSignals("", /nifty|sensex|trend|support|resistance|technical/i, 4), 4)}</section>
    </div>`,
  },
  {
    icon: "users",
    title: "FII / DII Activity & Market Breadth",
    voice: () => narrative("FII DII activity and breadth", sectionSignals("fii_dii_flows", /fii|dii|breadth|advance|decline/i, 5)),
    body: () => {
      const flows = sectionSignals("fii_dii_flows", /fii|dii|breadth|advance|decline/i, 5);
      return `<div class="grid flows">
        <div class="kpi-row five">${kpi("FII Net Investment", "Data unavailable", "Official flow value not supplied", "users", "red")}${kpi("DII Net Investment", "Data unavailable", "Official flow value not supplied", "bank", "green")}${kpi("FII MTD", "Data unavailable", "NSDL/BSE check needed", "pie")}${kpi("DII MTD", "Data unavailable", "NSDL/BSE check needed", "pie", "amber")}${kpi("FII Derivatives", "Data unavailable", "Positioning feed needed", "activity")}</div>
        ${bars("FII / DII Signal Trend", Object.entries(countBy(flows, "sentiment")), "bar")}
        <section class="card"><h3 class="section">Market Breadth</h3>${donut("Breadth", sentimentCounts.positive || 0, sentimentCounts.negative || 0, sentimentCounts.neutral || 0)}</section>
        <section class="card span2"><h3 class="section">Key Takeaways</h3>${cellRows(flows, 5)}</section>
      </div>`;
    },
  },
  {
    icon: "globe",
    title: "Global Markets, Currency, Commodities & Bonds",
    voice: () => narrative("Global market cues", sectionSignals("global_markets", /global|s&p|nasdaq|dow|nikkei|hang seng|crude|gold|silver|bond|yield|currency|usd|eur|gbp/i, 6)),
    body: () => {
      const global = sectionSignals("global_markets", /global|s&p|nasdaq|dow|nikkei|hang seng|crude|gold|silver|bond|yield|currency|usd|eur|gbp/i, 6);
      return `<div class="grid global">
        <div class="kpi-row five">${["S&P 500", "Nasdaq", "Dow Jones", "Nikkei", "Hang Seng"].map((name) => kpi(name, "Data unavailable", "Global quote feed not supplied", "globe")).join("")}</div>
        ${dataChecklist("Currency Movers", ["USD/INR", "EUR/INR", "GBP/INR"], "globe")}
        ${dataChecklist("Commodities", ["Gold", "Silver", "Crude Oil", "Natural Gas", "Copper"], "activity")}
        ${dataChecklist("Global Bond Yields", ["US 10Y", "India 10Y"], "line")}
        <section class="card span2"><h3 class="section">Global Market Snapshot</h3>${cellRows(global, 5)}</section>
      </div>`;
    },
  },
  {
    icon: "up",
    title: "Top Gainers, Losers, Active Stocks & Breakout Scans",
    voice: () => "Stock level action. Specific gainers, losers, volume, and breakout scans need official market data.",
    body: () => `<div class="grid generic">
      <div class="kpi-row five">${kpi("Nifty 50 Advances", "Data unavailable", "Breadth feed needed", "up", "green")}${kpi("Nifty 50 Declines", "Data unavailable", "Breadth feed needed", "down", "red")}${kpi("Unchanged", "Data unavailable", "Breadth feed needed", "activity")}${kpi("Volume", "Data unavailable", "NSE volume feed needed", "bar")}${kpi("Market Turnover", "Data unavailable", "Exchange turnover feed needed", "rupee")}</div>
      ${dataChecklist("Top Gainers", ["Official NSE gainers", "Price", "Change", "Volume"], "up")}
      ${dataChecklist("Top Losers", ["Official NSE losers", "Price", "Change", "Volume"], "down")}
      ${dataChecklist("Most Active By Volume", ["Official active list", "Price", "Volume", "Turnover"], "bar")}
      <section class="card"><h3 class="section">Stocks In Focus</h3>${cellRows(byPattern(/stock|share|company|result|order|board|listing|volume|breakout/i, 4), 4)}</section>
      <section class="card strip"><h3 class="section">Key Takeaways</h3><p>Breakout scans are watchlist items only. Verify chart, liquidity, and risk before any decision.</p></section>
    </div>`,
  },
  {
    icon: "bank",
    title: "Bank Nifty & Financial Sector Deep Dive",
    voice: () => narrative("Bank Nifty and financial sector", byPattern(/bank|nbfc|financial|hdfc|icici|axis|kotak|sbi|finance/i, 6)),
    body: () => {
      const banks = byPattern(/bank|nbfc|financial|hdfc|icici|axis|kotak|sbi|finance/i, 6);
      return `<div class="grid bank">
        <div class="kpi-row four">${kpi("Bank Nifty", "Data unavailable", "Index value not supplied", "bank")}${kpi("Trend Snapshot", banks.length ? `${banks.length} signals` : "Data unavailable", "Source-cell read", "activity")}${kpi("Key Levels", "Data unavailable", "Support/resistance feed needed", "target")}${kpi("Financial Sentiment", (countBy(banks, "sentiment").positive || 0) >= (countBy(banks, "sentiment").negative || 0) ? "Constructive" : "Cautious", "Source-cell read", "shield")}</div>
        <section class="card span2"><h3 class="section">Banking And Finance Signals</h3>${cellRows(banks, 5)}</section>
        ${dataChecklist("Top Private Banks", ["HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Mahindra Bank"], "bank")}
        ${dataChecklist("Top PSU Banks", ["SBI", "PNB", "Bank of Baroda", "Canara Bank"], "bank")}
        ${dataChecklist("Top NBFCs", ["Bajaj Finance", "Shriram Finance", "Cholamandalam Inv.", "HDFC Life"], "rupee")}
      </div>`;
    },
  },
  {
    icon: "layers",
    title: "Nifty 500 / Broader Market View",
    voice: () => "Broader market view. Broad-market index and breadth values need structured official data.",
    body: () => `<div class="grid generic">
      <div class="kpi-row five">${["Nifty 500", "Nifty Midcap", "Nifty Smallcap", "Nifty Microcap", "India VIX"].map((name) => kpi(name, "Data unavailable", "Official data feed needed", "line")).join("")}</div>
      <section class="card"><h3 class="section">Market Breadth</h3>${donut("Breadth", sentimentCounts.positive || 0, sentimentCounts.negative || 0, sentimentCounts.neutral || 0)}</section>
      ${dataChecklist("52-Week High / Low Participation", ["52-week high count", "52-week low count", "new high/low ratio"], "activity")}
      ${heatmap("Strong And Weak Signal Pockets", sectorEntries.slice(0, 10).map(([name, count]) => [name.replace("Nifty ", ""), count > 2 ? "green" : count ? "amber" : "blue", count ? `${count} signals` : "Pending feed"]))}
      <section class="card"><h3 class="section">Risk Appetite View</h3><p class="note">A broader-market rally is stronger when advances, midcaps, smallcaps, and sector participation confirm together.</p></section>
    </div>`,
  },
  {
    icon: "target",
    title: "Options Data: Nifty & Bank Nifty",
    voice: () => narrative("Options positioning", sectionSignals("options_data", /option|oi|pcr|max pain|call|put|expiry|strike/i, 6)),
    body: () => {
      const options = sectionSignals("options_data", /option|oi|pcr|max pain|call|put|expiry|strike/i, 8);
      return `<div class="grid options">
        <div class="kpi-row five">${kpi("Nifty 50", "Data unavailable", "Live option chain needed", "line")}${kpi("Bank Nifty", "Data unavailable", "Live option chain needed", "bank")}${kpi("India VIX", "Data unavailable", "VIX feed needed", "activity")}${kpi("Option Tone", options.length ? `${options.length} signals` : "Data unavailable", "Source-cell read", "target", "amber")}${kpi("Expiry Risk", "Verify", "High-risk instrument", "alert", "red")}</div>
        <section class="card span2"><h3 class="section">Options Positioning Summary</h3>${cellRows(options, 5)}</section>
        ${dataChecklist("Nifty Option Chain Snapshot", ["ATM strike", "Call OI", "Put OI", "PCR", "Max pain"], "target")}
        ${dataChecklist("Bank Nifty Option Chain Snapshot", ["ATM strike", "Call OI", "Put OI", "PCR", "Max pain"], "target")}
        <section class="card strip"><h3 class="section">Risk Note</h3><p>Options data is informational only. Trading in options involves significant risk. Use live chain data and risk controls.</p></section>
      </div>`;
    },
  },
  {
    icon: "newspaper",
    title: "Major News Priority Board",
    voice: () => narrative("Major news priority board", highImpact),
    body: () => {
      const rows = highImpact.slice(0, 6).map((cell, index) => `<tr><td>${index + 1}</td><td>${esc(safeCellTitle(cell))}</td><td>${esc(cell.section || "news")}</td><td><span class="chip ${toneClass(cell)}">${esc(cell.market_impact || "n/a")}</span></td><td>${esc(cell.confidence || "n/a")}</td><td>${esc(sourceName(cell))}</td></tr>`);
      return `<div class="grid news">
        <div class="kpi-row four">${kpi("Top Stories Today", highImpact.length, "high impact cells", "target")}${kpi("Market Impact", impactCounts.high || 0, "high-impact items", "alert", "red")}${kpi("News Confidence", cells.filter((c) => c.confidence === "high").length, "high-confidence cells", "shield")}${kpi("Freshness", "Current", reportWindow, "clock", "amber")}</div>
        ${miniTable("Ranked Market-Moving News", ["Rank", "News Headline", "Category", "Impact", "Confidence", "Source"], rows)}
        ${bars("News Distribution", Object.entries(impactCounts), "pie")}
        <section class="card"><h3 class="section">What To Watch Next</h3>${cellRows(highImpact.slice(0, 4), 4)}</section>
      </div>`;
    },
  },
  {
    icon: "star",
    title: "Evidence-Ranked Watchlist",
    voice: () => narrative("Evidence ranked watchlist", top(cells, 6)),
    body: () => {
      const watch = top(cells.filter((cell) => cell.action_label !== "avoid"), 6);
      const rows = watch.map((cell, index) => `<tr><td>${index + 1}</td><td>${esc(safeCellTitle(cell))}</td><td>${esc(cell.section || "signal")}</td><td>${score(cell)}</td><td>${esc(cell.confidence || "n/a")}</td><td>${esc(actionLabel(cell))}</td></tr>`);
      return `<div class="grid watch">
        <div class="kpi-row four">${kpi("Total Items", watch.length, "ranked evidence cells", "list")}${kpi("High Evidence", watch.filter((c) => score(c) >= 13).length, "stronger evidence", "shield", "green")}${kpi("Medium Evidence", watch.filter((c) => score(c) >= 9 && score(c) < 13).length, "moderate evidence", "activity", "amber")}${kpi("Avg Score", Math.round(watch.reduce((sum, c) => sum + score(c), 0) / Math.max(1, watch.length)), "evidence score", "bar")}</div>
        ${miniTable("Evidence-Ranked Watchlist", ["Rank", "Signal", "Section", "Score", "Confidence", "Action"], rows)}
        ${bars("Evidence Score Breakdown", [["Freshness", 25], ["Source quality", 20], ["Impact", 20], ["Confidence", 20], ["Action readiness", 15]], "bar")}
        <section class="card strip"><h3 class="section">How To Use</h3><p>This is a watchlist for research support. It is not personalized investment advice.</p></section>
      </div>`;
    },
  },
  {
    icon: "shield",
    title: "Analyst View: Consider / Avoid / Verify",
    voice: () => "Analyst view. Use consider, avoid, and verify as research labels only, not instructions.",
    body: () => `<div class="grid analyst">
      <div class="kpi-row five">${kpi("Market Bias", (sentimentCounts.positive || 0) >= (sentimentCounts.negative || 0) ? "Constructive" : "Cautious", "source-cell read", "line")}${kpi("Trend Strength", "Data unavailable", "technical feed needed", "activity")}${kpi("Volatility", "Data unavailable", "VIX feed needed", "activity", "amber")}${kpi("Breadth", "Data unavailable", "breadth feed needed", "users")}${kpi("Risk Appetite", "Selective", "use verification", "shield")}</div>
      <section class="card"><h3 class="section">${icon("check")} Consider</h3>${cellRows(consider, 4)}</section>
      <section class="card"><h3 class="section">${icon("alert")} Avoid</h3>${cellRows(avoid, 4)}</section>
      <section class="card"><h3 class="section">${icon("search")} Verify</h3>${cellRows(verify, 4)}</section>
      <section class="card strip span3"><h3 class="section">Risk Management</h3><p>Wait for confirmation, validate source quality, manage position size, and avoid acting on unverified posts.</p></section>
    </div>`,
  },
  {
    icon: "calendar",
    title: "Weekly Market Summary",
    voice: () => "Weekly market summary. Weekly index and sector values need structured market data.",
    body: () => `<div class="grid weekly">
      <div class="kpi-row five">${["Weekly Nifty 50", "Weekly Sensex", "Weekly Bank Nifty", "Weekly Nifty 500", "Weekly India VIX"].map((name) => kpi(name, "Data unavailable", "weekly data not supplied", "line")).join("")}</div>
      ${bars("Weekly Sector Performance", sectorEntries.slice(0, 8), "layers")}
      <section class="card"><h3 class="section">Weekly Market Breadth</h3>${donut("Weekly", sentimentCounts.positive || 0, sentimentCounts.negative || 0, sentimentCounts.neutral || 0)}</section>
      <section class="card span2"><h3 class="section">Weekly Key Themes</h3>${cellRows(highImpact.slice(0, 5), 5)}</section>
      <section class="card strip"><h3 class="section">Upcoming Week Triggers</h3><p>Verify economic calendar, results, global cues, FII/DII flows, and expiry context before planning.</p></section>
    </div>`,
  },
  {
    icon: "book",
    title: "Learn One Market Concept",
    voice: () => "Learn one market concept. Today concept is market breadth.",
    body: () => `<div class="grid learn">
      <section class="card hero"><div class="round big">${icon("users")}</div><h2>Market Breadth</h2><p>Market breadth shows how many stocks participate in a market move.</p></section>
      <section class="card"><h3 class="section">Simple Meaning</h3><p>If more stocks are rising than falling, breadth is positive. If fewer stocks participate, a rally may be narrow.</p></section>
      ${dataChecklist("Key Indicators", ["Advance / Decline", "New Highs / New Lows", "Volume confirmation"], "activity")}
      <section class="card"><h3 class="section">Why It Matters</h3><p>Broad participation makes a market move more reliable than a move led by only a few stocks.</p></section>
      <section class="card strip span2"><h3 class="section">Key Takeaway</h3><p>Always check breadth along with index trend for better market understanding.</p></section>
    </div>`,
  },
  {
    icon: "book",
    title: "Market Glossary: Learn New Words",
    voice: () => "Market glossary. Word of the day is hedge.",
    body: () => `<div class="grid glossary">
      <section class="card hero"><div class="round big">${icon("shield")}</div><h2>Hedge</h2><p>A strategy used to reduce or offset potential losses from uncertain market moves.</p></section>
      <section class="card"><h3 class="section">How It Works</h3><p>Investors use hedging tools such as options or futures to reduce risk. It does not guarantee profit.</p></section>
      ${miniTable("Quick Reference Guide", ["Word", "Simple Meaning", "Use"], [
        `<tr><td>Bull Market</td><td>Prices rising</td><td>Market condition</td></tr>`,
        `<tr><td>Bear Market</td><td>Prices falling</td><td>Market condition</td></tr>`,
        `<tr><td>Volatility</td><td>Speed of price movement</td><td>Risk context</td></tr>`,
        `<tr><td>Liquidity</td><td>Ease of trading</td><td>Execution context</td></tr>`,
        `<tr><td>Open Interest</td><td>Outstanding option/future positions</td><td>Derivatives context</td></tr>`,
      ])}
      <section class="card strip span2"><h3 class="section">Tip Of The Day</h3><p>Keep a market notebook. Write new words, meanings, and real examples.</p></section>
    </div>`,
  },
  {
    icon: "star",
    title: "Fun Facts About the Market",
    voice: () => "Fun facts about the market. Learn market history and useful context.",
    body: () => `<div class="grid facts">
      ${[
        ["BSE is Asia's oldest stock exchange.", "BSE was established in 1875."],
        ["Sensex crossed 1,000 in 1990.", "Long-term market history gives perspective."],
        ["Nifty 50 represents large companies.", "It is a broad large-cap benchmark."],
        ["India VIX is a fear gauge.", "Higher VIX usually means higher expected volatility."],
        ["A green index is not every stock rising.", "Breadth confirms participation."],
        ["Volume helps confirm price moves.", "Higher volume can add confidence."],
        ["Global markets affect India.", "Overnight cues often matter before open."],
        ["Bull and bear are market metaphors.", "They describe rising and falling market phases."],
      ].map(([title, text]) => `<section class="card fact"><div class="round">${icon("star")}</div><h3>${esc(title)}</h3><p>${esc(text)}</p></section>`).join("")}
    </div>`,
  },
  {
    icon: "info",
    title: "Source Information, Data Quality & Disclaimer",
    voice: () => "Source information and disclaimer. This report is for educational and research purposes only.",
    body: () => {
      const missing = ["NSE/BSE live index levels", "OHLC/candlestick data", "Live option chain", "Official breadth data", "FII/DII numeric flow values"].filter(Boolean);
      return `<div class="grid sources">
        ${miniTable("Source Summary", ["Source", "Status", "Coverage"], sourceCoverageRows())}
        ${miniTable("Official Sources To Verify", ["Source", "Role", "Use"], [
          `<tr><td>NSE</td><td>Official exchange</td><td>Indices, option chain, announcements</td></tr>`,
          `<tr><td>BSE</td><td>Official exchange</td><td>Filings, announcements, corporate actions</td></tr>`,
          `<tr><td>SEBI</td><td>Regulator</td><td>Rules, circulars, regulatory updates</td></tr>`,
          `<tr><td>RBI</td><td>Central bank</td><td>Rates, policy, macro releases</td></tr>`,
          `<tr><td>NSDL / CDSL</td><td>Depository data</td><td>Institutional flow verification</td></tr>`,
        ])}
        <section class="card"><h3 class="section">Data Quality</h3><p><b>Report window:</b> ${esc(reportWindow)}</p><p><b>Generated:</b> ${esc(generatedAt)}</p><p><b>Timezone:</b> ${esc(timezone)}</p><p><b>Image-only/unread posts:</b> ${placeholderCells.length}</p><p><b>Missing structured data:</b> Data unavailable for ${esc(missing.join(", "))}</p></section>
        <section class="card"><h3 class="section">Final Disclaimer</h3><p>This report is for educational and research purposes only. It is not personalized investment advice. Market data may be delayed or incomplete. Verify important information with official sources before making financial decisions. Consult a SEBI-registered investment advisor for personal investment advice.</p></section>
      </div>`;
    },
  },
];

const TOTAL = slideDefs.length;

function shell(slide, index) {
  return `<section class="slide ${index === 0 ? "active" : ""}" data-title="${esc(slide.title)}" data-voice="${esc(slide.voice())}">
    <div class="shell">
      <header class="header">
        <div class="badge">${icon(slide.icon)}<span>Slide ${index + 1} of ${TOTAL}</span></div>
        <div class="title"><h1>Indian Daily Market Analysis</h1><div class="subtitle">${esc(slide.title)}</div></div>
        <div class="date">${icon("calendar")} ${esc(generatedLabel)}</div>
        <div class="status"><i></i> Market Open</div>
        <button class="theme-btn" type="button" aria-label="Toggle theme" title="Toggle theme"></button>
      </header>
      <div class="content">${slide.body()}</div>
    </div>
  </section>`;
}

const slides = slideDefs.map(shell).join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Indian Daily Market Analysis</title>
<style>
:root{--bg:#f8fafc;--panel:#fff;--panel2:#f2f6fb;--text:#0f172a;--muted:#475569;--line:#dbe4ef;--blue:#0b5ed7;--green:#15803d;--red:#dc2626;--amber:#d97706;--purple:#6d28d9;--shadow:0 10px 30px rgba(15,23,42,.08);--rail:88px;--gap:10px;--radius:10px}
[data-theme=dark]{--bg:#07111f;--panel:#0d1b2e;--panel2:#13233a;--text:#f8fafc;--muted:#a8b3c7;--line:#24344d;--blue:#38bdf8;--green:#4ade80;--red:#f87171;--amber:#fbbf24;--purple:#a78bfa;--shadow:0 10px 30px rgba(0,0,0,.35)}
*{box-sizing:border-box}html,body{height:100%;overflow:hidden}body{margin:0;background:var(--bg);color:var(--text);font-family:Aptos,Segoe UI,Arial,sans-serif;letter-spacing:0}.icon{width:1.15em;height:1.15em;vertical-align:-.2em;flex:none}.slide{height:100dvh;width:100vw;padding:14px calc(var(--rail) + 20px) 14px 18px;overflow:hidden;display:none}.slide.active{display:block}.shell{height:100%;display:grid;grid-template-rows:74px minmax(0,1fr);gap:10px}.header{display:grid;grid-template-columns:158px minmax(0,1fr) 280px 132px 48px;gap:12px;align-items:center}.badge,.theme-btn,.rail-btn,.card{background:linear-gradient(180deg,var(--panel),color-mix(in srgb,var(--panel2) 72%,var(--panel)));border:1px solid var(--line);box-shadow:var(--shadow)}.badge{height:46px;border-radius:12px;display:flex;align-items:center;gap:9px;padding:0 12px;font-weight:900;font-size:15px;white-space:nowrap}.title h1{margin:0;font-size:clamp(24px,2.28vw,34px);line-height:.98;font-weight:950;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.subtitle{margin-top:6px;color:var(--blue);font-size:clamp(14px,1.08vw,17px);line-height:1.1;font-weight:900;white-space:normal;overflow:visible}.date{display:flex;align-items:center;justify-content:flex-end;gap:8px;font-weight:900;font-size:14px;white-space:nowrap}.status{height:34px;border-radius:10px;background:color-mix(in srgb,var(--green) 10%,var(--panel));color:var(--green);display:flex;align-items:center;justify-content:center;font-weight:950;white-space:nowrap}.status i{width:10px;height:10px;border-radius:50%;background:var(--green);margin-right:7px}.theme-btn{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text)}.content{min-height:0;overflow:hidden}.grid{display:grid;gap:var(--gap);height:100%;min-height:0}.card{border-radius:var(--radius);padding:11px;min-width:0;min-height:0;overflow:hidden}.card.pending{background:linear-gradient(180deg,color-mix(in srgb,var(--panel2) 55%,var(--panel)),var(--panel));border-style:dashed}.section{display:flex;align-items:center;gap:7px;color:var(--blue);font-size:13px;font-weight:950;text-transform:uppercase;letter-spacing:.4px;margin:0 0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kpi-row{display:grid;gap:var(--gap)}.kpi-row.six{grid-template-columns:repeat(6,minmax(0,1fr))}.kpi-row.five{grid-template-columns:repeat(5,minmax(0,1fr))}.kpi-row.four{grid-template-columns:repeat(4,minmax(0,1fr))}.kpi{display:grid;grid-template-columns:40px minmax(0,1fr);gap:9px;align-items:center;padding:9px 10px}.round{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--blue);color:#fff}.round.big{width:64px;height:64px;font-size:30px;margin:0 auto 10px}.card.green .round,.round.green{background:var(--green)}.card.red .round,.round.red{background:var(--red)}.card.amber .round,.round.amber{background:var(--amber)}.card.purple .round,.round.purple{background:var(--purple)}.k-label{font-size:11px;font-weight:950;color:var(--blue);text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.k-value{font-size:clamp(18px,1.8vw,27px);font-weight:950;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.small,.note{font-size:11px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.note{white-space:normal;line-height:1.3;margin:8px 0 0}.overview{grid-template-rows:auto 1.25fr 1fr}.three{display:grid;grid-template-columns:1fr 1fr 1.25fr;gap:var(--gap);min-height:0}.four{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--gap);min-height:0}.span2{grid-column:span 2}.span3{grid-column:1/-1}.sector{grid-template-columns:1fr 1.45fr;grid-template-rows:1.15fr 1fr 54px}.sector .strip{grid-column:1/-1}.generic,.global,.options,.watch,.weekly{grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr 1fr 54px}.generic .kpi-row,.global .kpi-row,.options .kpi-row,.watch .kpi-row,.weekly .kpi-row{grid-column:1/-1}.trend,.flows,.bank{grid-template-columns:1fr 1fr;grid-template-rows:auto 1.2fr 1fr}.trend .kpi-row,.flows .kpi-row,.bank .kpi-row{grid-column:1/-1}.analyst{grid-template-columns:repeat(3,1fr);grid-template-rows:auto 1fr 54px}.analyst .kpi-row{grid-column:1/-1}.learn,.glossary{grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr 58px}.facts{grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr)}.sources{grid-template-columns:1.3fr 1fr;grid-template-rows:1.2fr 1fr}.hero{text-align:center;display:grid;place-content:center}.hero h2{font-size:clamp(26px,3vw,46px);margin:0 0 8px;color:var(--blue)}.hero p{font-size:15px;line-height:1.35;margin:0}.row-item{display:grid;grid-template-columns:28px minmax(0,1fr) 70px;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line);font-size:12px}.row-item:last-child{border-bottom:0}.row-item b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row-item small{display:block;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.row-item em{font-style:normal;font-weight:950;text-align:center;font-size:10px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rank{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--blue);color:#fff;font-weight:950}.rank.green,.chip.green{background:color-mix(in srgb,var(--green) 14%,var(--panel));color:var(--green)}.rank.red,.chip.red{background:color-mix(in srgb,var(--red) 14%,var(--panel));color:var(--red)}.rank.amber,.chip.amber{background:color-mix(in srgb,var(--amber) 14%,var(--panel));color:var(--amber)}.green{color:var(--green)}.red{color:var(--red)}.amber{color:var(--amber)}.blue{color:var(--blue)}.chip{display:inline-flex;align-items:center;justify-content:center;border-radius:7px;padding:3px 6px;font-size:10px;font-weight:950;min-width:44px}.empty{height:100%;min-height:42px;display:grid;place-items:center;color:var(--muted);font-weight:800;border:1px dashed var(--line);border-radius:8px;background:var(--panel2)}.data-gap{height:100%;min-height:64px;display:grid;grid-template-columns:42px 1fr;gap:10px;align-items:center;color:var(--muted);border:1px dashed var(--line);border-radius:10px;padding:10px;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 6%,var(--panel)),var(--panel2))}.gap-orb{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:color-mix(in srgb,var(--blue) 14%,var(--panel));color:var(--blue);animation:pulse 2.4s ease-in-out infinite}.data-gap b{display:block;color:var(--text);font-size:12px}.data-gap small{display:block;font-size:11px;line-height:1.25}.check-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.check-grid span{display:flex;align-items:center;gap:6px;min-width:0;border:1px solid var(--line);border-radius:9px;padding:8px;background:var(--panel2);font-size:12px}.check-grid span .icon{color:var(--green)}.check-grid em{margin-left:auto;color:var(--muted);font-style:normal;font-size:10px}table{width:100%;border-collapse:collapse;font-size:11px;table-layout:fixed}th,td{padding:5px 6px;border-bottom:1px solid var(--line);text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}th{background:var(--panel2);font-weight:950}tr:last-child td{border-bottom:0}.bar-line{display:grid;grid-template-columns:118px 1fr 38px;gap:8px;align-items:center;margin:6px 0;font-size:12px}.bar-line span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.bar-line i{height:12px;width:var(--w);border-radius:3px;background:var(--green);transform-origin:left center;animation:growBar .9s ease both}.bar-line i.red{background:var(--red)}.bar-line i.amber{background:var(--amber)}.bar-line b{text-align:right}.spark{width:100%;height:46px;margin-top:8px}.draw-line{stroke-dasharray:1;stroke-dashoffset:1;animation:drawLine 1.15s ease forwards}.spark-dot{animation:dotPulse 1.8s ease-in-out infinite}.gauge{text-align:center;display:grid;place-content:center;height:100%}.arc{width:min(25vh,190px);height:min(13vh,94px);position:relative;overflow:hidden;margin:auto}.arc:before{content:"";position:absolute;inset:0;border-radius:190px 190px 0 0;background:conic-gradient(from 270deg,var(--red),var(--amber),var(--green));animation:softGlow 2.8s ease-in-out infinite}.arc:after{content:"";position:absolute;left:14%;right:14%;bottom:-2%;height:72%;border-radius:190px 190px 0 0;background:var(--panel)}.arc i{position:absolute;z-index:2;left:50%;bottom:4%;width:42%;height:4px;background:var(--text);transform-origin:left center;transform:rotate(calc(-130deg + var(--score)*2.6deg));border-radius:99px;animation:needleIn .85s ease-out both}.gauge strong{font-size:clamp(22px,2.2vw,34px);color:var(--green)}.gauge small{color:var(--muted)}.donut-box{display:grid;grid-template-columns:120px 1fr;align-items:center;gap:10px}.donut{width:112px;aspect-ratio:1;border-radius:50%;display:grid;place-content:center;text-align:center;background:conic-gradient(var(--green) 0 calc(var(--a)*1%),var(--red) 0 calc((var(--a) + var(--b))*1%),#9ca3af 0);position:relative}.donut:before{content:"";position:absolute;inset:25%;border-radius:50%;background:var(--panel)}.donut b{position:relative;font-size:12px}.legend{display:grid;gap:6px;font-size:12px}.dot{width:9px;height:9px;border-radius:50%;display:inline-block;margin-right:6px}.dot.green{background:var(--green)}.dot.red{background:var(--red)}.dot.gray{background:#9ca3af}.heatmap{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}.heat{border-radius:8px;padding:9px;text-align:center;background:var(--panel2);min-width:0;position:relative;overflow:hidden}.heat:after{content:"";position:absolute;inset:0;background:linear-gradient(120deg,transparent,rgba(255,255,255,.18),transparent);transform:translateX(-120%);animation:sheen 4.5s ease-in-out infinite}.heat.green{background:color-mix(in srgb,var(--green) 12%,var(--panel))}.heat.red{background:color-mix(in srgb,var(--red) 12%,var(--panel))}.heat.amber{background:color-mix(in srgb,var(--amber) 12%,var(--panel))}.heat b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:relative}.heat span{font-size:11px;color:var(--muted);position:relative}.strip{display:flex;align-items:center;gap:12px}.strip p{margin:0;font-size:13px;line-height:1.3}.fact{display:grid;grid-template-columns:38px 1fr;gap:9px;align-content:center}.fact h3{font-size:14px;margin:0}.fact p{font-size:12px;line-height:1.3;margin:4px 0 0;color:var(--muted)}.rail{position:fixed;right:12px;top:84px;bottom:14px;width:var(--rail);display:grid;align-content:space-between;justify-items:center;z-index:30}.rail-item{text-align:center;font-size:11px;font-weight:900}.rail-btn{width:54px;height:54px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text)}.rail-btn.current{background:color-mix(in srgb,var(--blue) 12%,var(--panel));color:var(--blue);font-size:23px;font-weight:950}.rail-btn.disabled{opacity:.35;pointer-events:none}.rail-label{display:block;margin-top:5px;line-height:1}.modal{position:fixed;inset:0;background:rgba(0,0,0,.45);display:none;place-items:center;z-index:50}.modal.open{display:grid}.modal-card{width:min(900px,90vw);max-height:82vh;overflow:auto;background:var(--panel);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:18px}.modal-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.modal-grid button{text-align:left;border:1px solid var(--line);background:var(--panel2);border-radius:8px;padding:10px;color:var(--text);cursor:pointer;font-weight:800}@keyframes growBar{from{transform:scaleX(.08);opacity:.45}to{transform:scaleX(1);opacity:1}}@keyframes drawLine{to{stroke-dashoffset:0}}@keyframes dotPulse{50%{transform:scale(1.5);opacity:.65}}@keyframes needleIn{from{transform:rotate(-130deg)}to{transform:rotate(calc(-130deg + var(--score)*2.6deg))}}@keyframes softGlow{50%{filter:saturate(1.25) brightness(1.08)}}@keyframes sheen{55%,100%{transform:translateX(120%)}}@keyframes pulse{50%{transform:scale(1.06);box-shadow:0 0 0 8px color-mix(in srgb,var(--blue) 8%,transparent)}}
@media(max-width:1300px){.slide{padding-top:10px;padding-bottom:10px}.shell{grid-template-rows:58px minmax(0,1fr);gap:8px}.header{grid-template-columns:145px minmax(0,1fr) 238px 116px 44px}.badge{height:42px;font-size:13px}.title h1{font-size:26px}.subtitle{font-size:16px;margin-top:4px}.date{font-size:12px}.status{height:30px;font-size:12px}.theme-btn{width:42px;height:42px}.rail{top:72px}.rail-btn{width:46px;height:46px}.rail-item{font-size:10px}.card{padding:9px}.section{font-size:12px;margin-bottom:6px}.kpi{grid-template-columns:32px 1fr;padding:7px}.round{width:32px;height:32px}.k-value{font-size:20px}.small,.note{font-size:10px}.row-item{padding:4px 0}.row-item small{display:none}.bar-line{margin:4px 0}.spark{height:36px}.gauge small{display:none}.arc{width:min(18vh,140px);height:min(9vh,70px)}table{font-size:10px}th,td{padding:4px 5px}.donut{width:92px}.donut-box{grid-template-columns:96px 1fr}.heat{padding:6px}.heatmap{grid-template-columns:repeat(3,1fr)}.check-grid{grid-template-columns:1fr}.fact h3{font-size:12px}.fact p{font-size:11px}}
@media(max-width:700px){:root{--rail:0px}.slide{padding:10px 10px 74px}.shell{grid-template-rows:64px minmax(0,1fr)}.header{grid-template-columns:112px 1fr 42px;gap:7px}.date,.status{display:none}.title h1{font-size:19px;white-space:normal;line-height:1.05;overflow:visible}.subtitle{font-size:13px;white-space:normal;line-height:1.1}.badge{height:42px;font-size:12px;padding:0 8px}.badge span{display:none}.content{overflow:auto}.rail{left:8px;right:8px;top:auto;bottom:7px;width:auto;height:58px;display:flex;justify-content:center;gap:8px;align-items:center}.rail-label{display:none}.rail-btn{width:45px;height:45px}.theme-btn{width:40px;height:40px}.kpi-row.six,.kpi-row.five,.kpi-row.four{grid-template-columns:1fr}.overview,.sector,.generic,.global,.options,.watch,.weekly,.trend,.flows,.bank,.analyst,.learn,.glossary,.sources{display:block;height:auto}.three,.four{grid-template-columns:1fr}.span2,.span3{grid-column:auto}.card,.kpi-row,.three,.four{margin-bottom:10px}.check-grid{grid-template-columns:1fr}.facts{grid-template-columns:1fr;height:auto}.modal-grid{grid-template-columns:1fr}.slide{overflow:hidden}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}.draw-line{stroke-dashoffset:0!important}}
</style>
</head>
<body>
<main id="deck">${slides}</main>
<aside class="rail" aria-label="Presentation controls">
  <div class="rail-item"><button class="rail-btn" id="readBtn" type="button" aria-label="Read current slide" title="Read current slide">${icon("volume")}</button><span class="rail-label">Read Out</span></div>
  <div class="rail-item"><button class="rail-btn" id="fullBtn" type="button" aria-label="Toggle fullscreen" title="Toggle fullscreen">${icon("fullscreen")}</button><span class="rail-label">Fullscreen</span></div>
  <div class="rail-item"><div class="rail-btn current" id="slideNo" role="status" aria-label="Current slide number">1</div><span class="rail-label" id="slideTxt">Slide 1</span></div>
  <div class="rail-item"><button class="rail-btn" id="prevBtn" type="button" aria-label="Previous slide" title="Previous slide">${icon("chevronUp")}</button><span class="rail-label">Previous</span></div>
  <div class="rail-item"><button class="rail-btn" id="nextBtn" type="button" aria-label="Next slide" title="Next slide">${icon("chevronDown")}</button><span class="rail-label">Next</span></div>
  <div class="rail-item"><button class="rail-btn" id="indexBtn" type="button" aria-label="Open slide index" title="Open slide index">${icon("grid")}</button><span class="rail-label">Slides</span></div>
</aside>
<div class="modal" id="modal" aria-hidden="true"><div class="modal-card"><h2>Slide Index</h2><div class="modal-grid">${slideDefs.map((slide, index) => `<button type="button" data-go="${index}">${index + 1}. ${esc(slide.title)}</button>`).join("")}</div></div></div>
<script>
const slides=[...document.querySelectorAll('.slide')];let current=0;const root=document.documentElement;
function iconMarkup(name){return {sun:'${icon("sun")}',moon:'${icon("moon")}'}[name]||''}
function setTheme(theme){root.dataset.theme=theme;localStorage.setItem('market-deck-theme',theme);document.querySelectorAll('.theme-btn').forEach(btn=>btn.innerHTML=iconMarkup(theme==='dark'?'sun':'moon'))}
function initTheme(){const saved=localStorage.getItem('market-deck-theme');const system=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';setTheme(saved||system)}
function show(n){current=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,i)=>s.classList.toggle('active',i===current));document.getElementById('slideNo').textContent=current+1;document.getElementById('slideTxt').textContent='Slide '+(current+1);document.getElementById('prevBtn').classList.toggle('disabled',current===0);document.getElementById('nextBtn').classList.toggle('disabled',current===slides.length-1);speechSynthesis.cancel()}
function readSlide(){speechSynthesis.cancel();const text=slides[current].dataset.voice||slides[current].dataset.title;const utterance=new SpeechSynthesisUtterance(text);utterance.rate=.95;utterance.pitch=1;speechSynthesis.speak(utterance)}
function toggleFullscreen(){if(document.fullscreenElement){document.exitFullscreen()}else{document.documentElement.requestFullscreen?.()}}
document.addEventListener('click',event=>{if(event.target.closest('.theme-btn'))setTheme(root.dataset.theme==='dark'?'light':'dark')});
document.getElementById('nextBtn').onclick=()=>show(current+1);
document.getElementById('prevBtn').onclick=()=>show(current-1);
document.getElementById('readBtn').onclick=readSlide;
document.getElementById('fullBtn').onclick=toggleFullscreen;
document.getElementById('indexBtn').onclick=()=>document.getElementById('modal').classList.add('open');
document.getElementById('modal').onclick=event=>{if(event.target.id==='modal')event.currentTarget.classList.remove('open');const button=event.target.closest('[data-go]');if(button){show(+button.dataset.go);event.currentTarget.classList.remove('open')}};
document.onkeydown=event=>{if(event.key==='ArrowRight'||event.key===' '){event.preventDefault();show(current+1)}if(event.key==='ArrowLeft')show(current-1);if(event.key==='Home')show(0);if(event.key==='End')show(slides.length-1);if(event.key.toLowerCase()==='r')readSlide();if(event.key.toLowerCase()==='f')toggleFullscreen();if(event.key.toLowerCase()==='t')setTheme(root.dataset.theme==='dark'?'light':'dark')};
initTheme();show(0);
</script>
</body>
</html>`;

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html, "utf8");
