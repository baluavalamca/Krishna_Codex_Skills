#!/usr/bin/env node
/**
 * Browser-validate Mermaid blocks from an artifact directory.
 */

import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

function parseArgs(argv) {
  const args = { artifactDir: null, outDir: null };
  for (let i = 2; i < argv.length; i += 1) {
    const value = argv[i];
    if (value === "--out") {
      args.outDir = argv[++i];
    } else if (!args.artifactDir) {
      args.artifactDir = value;
    } else {
      throw new Error(`Unexpected argument: ${value}`);
    }
  }
  if (!args.artifactDir) throw new Error("Usage: validate_mermaid_render.mjs <artifact_dir> [--out screenshots]");
  return args;
}

function loadPlaywright() {
  try {
    return require("playwright");
  } catch {
    throw new Error("Playwright is not resolvable. Set NODE_PATH to a node_modules directory that contains playwright.");
  }
}

async function launchBrowser(chromium) {
  try {
    return await chromium.launch();
  } catch (error) {
    const candidates = [
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    ];
    const chrome = candidates.find((candidate) => fs.existsSync(candidate));
    if (!chrome) throw error;
    return chromium.launch({ executablePath: chrome });
  }
}

function walkFiles(root) {
  const files = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name);
    if (entry.isDirectory()) files.push(...walkFiles(full));
    if (entry.isFile() && [".md", ".mmd", ".html"].includes(path.extname(entry.name).toLowerCase())) files.push(full);
  }
  return files;
}

function extractBlocks(root) {
  const blocks = [];
  for (const file of walkFiles(root)) {
    const text = fs.readFileSync(file, "utf8");
    const relative = path.relative(root, file);
    if (file.toLowerCase().endsWith(".mmd")) {
      blocks.push({ source: relative, code: text.trim() });
      continue;
    }
    for (const match of text.matchAll(/```mermaid\s+([\s\S]*?)```/gi)) {
      blocks.push({ source: relative, code: match[1].trim() });
    }
    for (const match of text.matchAll(/<(?:div|pre|code)[^>]+class=["'][^"']*\bmermaid\b[^"']*["'][^>]*>([\s\S]*?)<\/(?:div|pre|code)>/gi)) {
      blocks.push({ source: relative, code: match[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&").trim() });
    }
  }
  return blocks.filter((block) => block.code && !block.code.includes("Status: Not started"));
}

function buildHtml(blocks) {
  const payload = JSON.stringify(blocks).replace(/</g, "\\u003c");
  return `<!doctype html>
<html><head><meta charset="utf-8"><title>Mermaid validation</title></head>
<body>
<script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
<script>
window.__blocks = ${payload};
window.__results = [];
(async () => {
  mermaid.initialize({ startOnLoad: false, securityLevel: "strict" });
  for (let i = 0; i < window.__blocks.length; i += 1) {
    const block = window.__blocks[i];
    try {
      await mermaid.parse(block.code);
      const div = document.createElement("div");
      div.className = "mermaid";
      div.textContent = block.code;
      document.body.appendChild(div);
      window.__results.push({ source: block.source, ok: true });
    } catch (error) {
      window.__results.push({ source: block.source, ok: false, error: String(error && error.message ? error.message : error) });
    }
  }
  try { await mermaid.run({ querySelector: ".mermaid" }); } catch (error) { window.__renderError = String(error && error.message ? error.message : error); }
  window.__done = true;
})();
</script>
</body></html>`;
}

async function main() {
  const args = parseArgs(process.argv);
  const root = path.resolve(args.artifactDir);
  if (!fs.existsSync(root)) throw new Error(`Artifact directory not found: ${root}`);
  const outDir = path.resolve(args.outDir || path.join(root, "exports", "images"));
  fs.mkdirSync(outDir, { recursive: true });
  process.env.TEMP = outDir;
  process.env.TMP = outDir;

  const blocks = extractBlocks(root);
  if (!blocks.length) {
    console.log("Mermaid render validation: PASS (no diagrams found)");
    return;
  }
  const tempHtml = path.join(outDir, "mermaid-validation.html");
  fs.writeFileSync(tempHtml, buildHtml(blocks), "utf8");

  const { chromium } = loadPlaywright();
  const browser = await launchBrowser(chromium);
  const errors = [];
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(`file:///${tempHtml.replace(/\\/g, "/")}`, { waitUntil: "networkidle" });
    await page.waitForFunction(() => window.__done === true, null, { timeout: 15000 });
    const results = await page.evaluate(() => ({ results: window.__results, renderError: window.__renderError || "" }));
    for (const result of results.results) {
      if (!result.ok) errors.push(`${result.source}: ${result.error}`);
    }
    if (results.renderError) errors.push(`Mermaid render error: ${results.renderError}`);
    await page.screenshot({ path: path.join(outDir, "mermaid-validation.png"), fullPage: true });
    await page.close();
  } finally {
    await browser.close();
  }
  if (errors.length) {
    console.log("Mermaid render validation: FAIL");
    for (const error of errors) console.log(`- ${error}`);
    process.exitCode = 1;
    return;
  }
  console.log(`Mermaid render validation: PASS (${blocks.length} diagram blocks)`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
