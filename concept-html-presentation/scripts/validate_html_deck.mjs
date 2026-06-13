#!/usr/bin/env node
/**
 * Render-check a single-file Reveal.js HTML deck with Playwright.
 */

import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

function parseArgs(argv) {
  const args = {
    htmlPath: null,
    outDir: null,
    viewports: [
      { width: 1366, height: 768, name: "desktop" },
      { width: 390, height: 844, name: "mobile" },
    ],
  };
  for (let i = 2; i < argv.length; i += 1) {
    const value = argv[i];
    if (value === "--out") {
      args.outDir = argv[++i];
    } else if (value === "--viewport") {
      const [width, height] = argv[++i].split("x").map(Number);
      if (!width || !height) throw new Error("--viewport must be WIDTHxHEIGHT");
      args.viewports = [{ width, height, name: `${width}x${height}` }];
    } else if (!args.htmlPath) {
      args.htmlPath = value;
    } else {
      throw new Error(`Unexpected argument: ${value}`);
    }
  }
  if (!args.htmlPath) throw new Error("Usage: validate_html_deck.mjs html/index.html [--out screenshots]");
  return args;
}

function loadPlaywright() {
  try {
    return require("playwright");
  } catch (error) {
    throw new Error(
      "Playwright is not resolvable. Run with NODE_PATH pointing at a node_modules that contains playwright."
    );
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

async function inspectPage(page) {
  return page.evaluate(() => {
    const visible = (element) => {
      const style = window.getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return style.visibility !== "hidden" && style.display !== "none" && rect.width > 0 && rect.height > 0;
    };
    const overflow = [];
    const scope = document.querySelector(".reveal .slides section.present") || document.querySelector(".reveal .slides section");
    for (const element of (scope ? scope.querySelectorAll("*") : [])) {
      if (!visible(element)) continue;
      const tag = element.tagName.toLowerCase();
      if (tag === "svg" || tag === "canvas" || tag === "foreignobject" || element.closest("svg")) continue;
      const rect = element.getBoundingClientRect();
      const outsideViewport =
        rect.left < -4 ||
        rect.top < -4 ||
        rect.right > window.innerWidth + 4 ||
        rect.bottom > window.innerHeight + 4;
      if (outsideViewport) {
        overflow.push({
          tag,
          text: (element.textContent || "").trim().slice(0, 80),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          left: Math.round(rect.left),
          top: Math.round(rect.top),
          right: Math.round(rect.right),
          bottom: Math.round(rect.bottom),
        });
      }
    }
    return {
      title: document.title,
      revealReady: Boolean(window.Reveal),
      mermaidBlocks: document.querySelectorAll(".mermaid").length,
      slides: document.querySelectorAll(".reveal .slides section").length,
      themeToggle: Boolean(document.querySelector("#theme-toggle,[data-theme-toggle]")),
      search: Boolean(document.querySelector("input[type='search'], .searchbox")),
      overflow: overflow.slice(0, 25),
    };
  });
}

async function main() {
  const args = parseArgs(process.argv);
  const htmlPath = path.resolve(args.htmlPath);
  if (!fs.existsSync(htmlPath)) throw new Error(`HTML file not found: ${htmlPath}`);
  const tempRoot = path.resolve(args.outDir || path.join(process.cwd(), "deck-render-check"));
  fs.mkdirSync(tempRoot, { recursive: true });
  process.env.TEMP = tempRoot;
  process.env.TMP = tempRoot;
  if (args.outDir) fs.mkdirSync(path.resolve(args.outDir), { recursive: true });

  const { chromium } = loadPlaywright();
  const browser = await launchBrowser(chromium);
  const errors = [];
  const warnings = [];
  try {
    for (const viewport of args.viewports) {
      const page = await browser.newPage({ viewport });
      const consoleErrors = [];
      page.on("console", (message) => {
        if (message.type() === "error") consoleErrors.push(message.text());
      });
      page.on("pageerror", (error) => consoleErrors.push(error.message));
      await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);

      const info = await inspectPage(page);
      if (!info.revealReady) errors.push(`${viewport.name}: Reveal runtime is not available.`);
      if (info.slides < 1) errors.push(`${viewport.name}: No Reveal slides detected.`);
      if (!info.themeToggle) warnings.push(`${viewport.name}: Theme toggle control not detected.`);
      if (!info.search) warnings.push(`${viewport.name}: Search control not detected.`);
      if (consoleErrors.length) errors.push(`${viewport.name}: Console/page errors: ${consoleErrors.join(" | ")}`);
      if (info.overflow.length) {
        errors.push(`${viewport.name}: Visible overflow detected: ${JSON.stringify(info.overflow.slice(0, 5))}`);
      }
      if (args.outDir) {
        const screenshotPath = path.join(path.resolve(args.outDir), `deck-${viewport.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }

  if (errors.length) {
    console.log("Render validation: FAIL");
    for (const item of errors) console.log(`- ${item}`);
    for (const item of warnings) console.log(`- Warning: ${item}`);
    process.exitCode = 1;
    return;
  }
  console.log("Render validation: PASS");
  for (const item of warnings) console.log(`- Warning: ${item}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
