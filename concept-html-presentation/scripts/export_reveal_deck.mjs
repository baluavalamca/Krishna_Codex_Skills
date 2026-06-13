#!/usr/bin/env node
/**
 * Export a Reveal.js single-file deck to PDF and first-slide screenshots.
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

function parseArgs(argv) {
  const args = {
    htmlPath: null,
    pdf: null,
    screenshots: null,
  };
  for (let i = 2; i < argv.length; i += 1) {
    const value = argv[i];
    if (value === "--pdf") {
      args.pdf = argv[++i];
    } else if (value === "--screenshots") {
      args.screenshots = argv[++i];
    } else if (!args.htmlPath) {
      args.htmlPath = value;
    } else {
      throw new Error(`Unexpected argument: ${value}`);
    }
  }
  if (!args.htmlPath || (!args.pdf && !args.screenshots)) {
    throw new Error("Usage: export_reveal_deck.mjs html/index.html --pdf exports/pdf/deck.pdf [--screenshots exports/images]");
  }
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

async function main() {
  const args = parseArgs(process.argv);
  const htmlPath = path.resolve(args.htmlPath);
  if (!fs.existsSync(htmlPath)) throw new Error(`HTML file not found: ${htmlPath}`);
  const tempRoot = path.resolve(args.screenshots || (args.pdf ? path.dirname(args.pdf) : path.join(process.cwd(), "deck-export")));
  fs.mkdirSync(tempRoot, { recursive: true });
  process.env.TEMP = tempRoot;
  process.env.TMP = tempRoot;
  const { chromium } = loadPlaywright();
  const browser = await launchBrowser(chromium);
  try {
    const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
    const url = `${pathToFileURL(htmlPath).href}?print-pdf`;
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    if (args.pdf) {
      const pdfPath = path.resolve(args.pdf);
      fs.mkdirSync(path.dirname(pdfPath), { recursive: true });
      await page.pdf({
        path: pdfPath,
        format: "A4",
        landscape: true,
        printBackground: true,
        preferCSSPageSize: true,
      });
      const pdfSize = fs.statSync(pdfPath).size;
      if (pdfSize <= 0) throw new Error(`PDF export is empty: ${pdfPath}`);
      console.log(`PDF written: ${pdfPath}`);
    }
    if (args.screenshots) {
      const outDir = path.resolve(args.screenshots);
      fs.mkdirSync(outDir, { recursive: true });
      await page.screenshot({ path: path.join(outDir, "deck-first-slide.png"), fullPage: true });
      console.log(`Screenshot written: ${path.join(outDir, "deck-first-slide.png")}`);
    }
    await page.close();
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
