#!/usr/bin/env node
import fs from "node:fs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: validate_html_presentation.mjs deck.html");
  process.exit(2);
}

const html = fs.readFileSync(file, "utf8");
const errors = [];

function failIf(condition, message) {
  if (condition) errors.push(message);
}

function extractDataObject(source) {
  const start = source.indexOf("const DATA =");
  if (start < 0) return null;
  const render = source.indexOf("/* ============================================================", start);
  if (render < 0) return null;
  const block = source.slice(start, render);
  try {
    return Function(`${block}\nreturn DATA;`)();
  } catch (error) {
    errors.push(`Unable to parse DATA object: ${error.message}`);
    return null;
  }
}

function isPlaceholder(value) {
  return /^(verify|data unavailable|login required|public preview only|manual verify)$/i.test(String(value ?? "").trim());
}

const canonicalTemplate = html.includes("const DATA =") && /<section id="s1"/.test(html);
if (canonicalTemplate) {
  const data = extractDataObject(html);
  const sectionCount = (html.match(/<section id="s\d+"/g) || []).length;
  const externalScripts = [...html.matchAll(/<script\b[^>]*\bsrc\s*=/gi)];
  const googleRefs = (html.match(/fonts\.googleapis|fonts\.gstatic/g) || []).length;
  const chartRefs = (html.match(/cdn\.jsdelivr\.net\/npm\/chart\.js/g) || []).length;

  failIf(sectionCount < 20, `Canonical template should preserve existing sections, found ${sectionCount}`);
  failIf(externalScripts.length !== 1, `Canonical template should preserve one Chart.js script reference, found ${externalScripts.length}`);
  failIf(googleRefs < 2, "Canonical template should preserve Google Font references");
  failIf(chartRefs !== 1, "Canonical template should preserve Chart.js CDN reference");
  failIf(!html.includes("RENDERING"), "Canonical template missing rendering boundary");
  failIf(/Date:\s*n\/a/i.test(html), "Deck contains Date: n/a");
  failIf(/\bBuy now\b|\bSell now\b|Guaranteed profit|Sure shot|Jackpot|Risk-free|Must buy|Target guaranteed|Insider tip/i.test(html), "Deck contains banned advisory language");

  if (data) {
    const pctArrays = [
      ["DATA.sectors", data.sectors || []],
      ["DATA.gainers", data.gainers || []],
      ["DATA.losers", data.losers || []],
      ["DATA.bankNiftyComp", data.bankNiftyComp || []],
      ["DATA.globalEq", data.globalEq || []],
      ["DATA.globalFx", data.globalFx || []],
      ["DATA.broader", data.broader || []],
    ];
    for (const [name, rows] of pctArrays) {
      rows.forEach((row, i) => {
        failIf(typeof row.pct !== "number", `${name}[${i}].pct must be numeric for pctFmt()`);
      });
    }

    const mappedStocks = new Set([
      "ASIAN PAINTS",
      "ADANI ENT",
      "TATA STEEL",
      "HINDALCO",
      "BEL",
      "EICHER MOTORS",
      "BAJAJ AUTO",
      "INFOSYS",
      "TECH MAHINDRA",
      "SUN PHARMA",
      "HDFC BANK",
      "ICICI BANK",
      "SBI",
      "AXIS BANK",
      "KOTAK BANK",
      "INDUSIND",
    ]);
    for (const [name, rows] of [["DATA.gainers", data.gainers || []], ["DATA.losers", data.losers || []], ["DATA.active", data.active || []]]) {
      rows.forEach((row, i) => {
        const symbol = String(row.sym || "").toUpperCase();
        if (mappedStocks.has(symbol)) {
          failIf(isPlaceholder(row.ltp), `${name}[${i}].ltp is still ${row.ltp}; mapped stocks must be filled when yfinance returns data`);
        }
      });
    }

    for (const [i, row] of (data.active || []).entries()) {
      const symbol = String(row.sym || "").toUpperCase();
      if (mappedStocks.has(symbol)) {
        failIf(isPlaceholder(row.vol), `DATA.active[${i}].vol is still ${row.vol}; mapped active stocks should use report-date volume when available`);
      }
    }

    const sourcesText = JSON.stringify(data.sources || []);
    failIf(/GMP/i.test(sourcesText) && !/market chatter|unofficial/i.test(JSON.stringify(data)), "GMP sources must be labeled market chatter / unofficial");
    const dataText = JSON.stringify(data);
    failIf(/Verify NSE\/BSE|Verify NSE|Verify BSE|Verify with NSE/i.test(dataText), "Canonical DATA contains static exchange verification placeholders; use a source-state note or fetched value instead");
  }

  if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
  }
  console.log(`Canonical template validation passed (${sectionCount} sections).`);
  process.exit(0);
}

const slideCount = (html.match(/<section class="slide\b/g) || []).length;
const railButtonCount = (html.match(/class="rail-btn\b/g) || []).length;
const railAriaCount = (html.match(/class="rail-btn\b[^"]*"[^>]*aria-label="/g) || []).length;
const externalScripts = [...html.matchAll(/<script\b[^>]*\bsrc\s*=/gi)];
const externalStyles = [...html.matchAll(/<link\b[^>]*rel=["']?stylesheet/gi)];
const imgTags = [...html.matchAll(/<img\b/gi)];
const slideTitles = [
  "Market Overview",
  "Sector Performance Overview",
  "IPO, Corporate News &amp; Economic Events",
  "Market Trend &amp; Technical Overview",
  "FII / DII Activity &amp; Market Breadth",
  "Global Markets, Currency, Commodities &amp; Bonds",
  "Top Gainers, Losers, Active Stocks &amp; Breakout Scans",
  "Bank Nifty &amp; Financial Sector Deep Dive",
  "Nifty 500 / Broader Market View",
  "Options Data: Nifty &amp; Bank Nifty",
  "Major News Priority Board",
  "Evidence-Ranked Watchlist",
  "Analyst View: Consider / Avoid / Verify",
  "Weekly Market Summary",
  "Learn One Market Concept",
  "Market Glossary: Learn New Words",
  "Fun Facts About the Market",
  "Source Information, Data Quality &amp; Disclaimer",
];

for (const title of slideTitles) {
  failIf(!html.includes(title), `Missing slide title: ${title}`);
}

const requiredTokens = [
  "<!doctype html>",
  "Indian Daily Market Analysis",
  "Data unavailable",
  "Presentation controls",
  "speechSynthesis",
  "SpeechSynthesisUtterance",
  "requestFullscreen",
  "localStorage",
  "prefers-color-scheme",
  "data-theme",
  "ArrowRight",
  "ArrowLeft",
  "Home",
  "End",
  "This report is for educational and research purposes only",
  "not personalized investment advice",
  "SEBI-registered investment advisor",
];

for (const token of requiredTokens) {
  failIf(!html.includes(token), `Missing token: ${token}`);
}

const bannedPhrases = [
  "Buy now",
  "Sell now",
  "Guaranteed profit",
  "Sure shot",
  "Jackpot",
  "Risk-free",
  "Must buy",
  "Target guaranteed",
  "Insider tip",
];

for (const phrase of bannedPhrases) {
  failIf(new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(html), `Banned phrase found: ${phrase}`);
}

failIf(slideCount !== 18, `Expected exactly 18 slides, found ${slideCount}`);
failIf(imgTags.length > 0, "Deck must not use <img> tags or external image icons");
failIf(externalScripts.length > 0, "Deck must not depend on external JavaScript files");
failIf(externalStyles.length > 0, "Deck must not depend on external CSS files");
failIf(/<script\b[^>]*\btype=["']module["']/i.test(html), "Deck must not use module scripts");
failIf(/\bimport\s*\(/.test(html) || /^\s*import\s/m.test(html), "Deck must not use runtime module imports");
failIf(/localhost|127\.0\.0\.1|http:\/\/0\.0\.0\.0/i.test(html), "Deck must not depend on a local dev server");
failIf(/Date:\s*n\/a/i.test(html), "Deck contains Date: n/a");
failIf(/<button[^>]*>\s*(Prev|Next|Read|Pause|Fullscreen)\s*<\/button>/i.test(html), "Deck contains visible text navigation buttons");
failIf(!/<(?:nav|aside) class="rail"[^>]*aria-label="Presentation controls"/.test(html), "Missing accessible right-side control rail");
failIf(railButtonCount < 6, `Expected right rail icon controls, found ${railButtonCount}`);
failIf(railAriaCount !== railButtonCount, "Every rail button must include an aria-label");
failIf(!/(?:min-width|width):\s*(?:44|46|54)px/.test(html) || !/(?:min-height|height):\s*(?:44|46|54)px/.test(html), "Icon controls must preserve at least 44px hit targets");
failIf(!/100dvh/.test(html), "Deck must use dynamic viewport height");
failIf(!/clamp\(/.test(html), "Deck must use responsive clamp() sizing");
failIf(!/grid-template-columns/.test(html), "Deck must use responsive grid layouts");
failIf(!/data-chart="/.test(html), "Deck must include inline chart primitives");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`HTML presentation validation passed (${slideCount} slides, ${railButtonCount} rail controls).`);
