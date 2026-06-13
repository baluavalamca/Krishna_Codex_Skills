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
