#!/usr/bin/env node
import { existsSync } from "node:fs";
import process from "node:process";

const args = process.argv.slice(2);
const targetUrl = args.find((a) => !a.startsWith("-"));
const jsonOnly = args.includes("--json");

if (!targetUrl) {
  console.error("Usage: node scripts/audit.mjs <url> [--json]");
  process.exit(1);
}

const VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1440, height: 900 },
];

async function launchBrowser() {
  try {
    const pw = await import("playwright");
    return await pw.chromium.launch({ headless: true });
  } catch {
    const pwc = await import("playwright-core");
    const candidates = [
      "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
      "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
      "/usr/bin/chromium",
      "/usr/bin/google-chrome",
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ];
    const executablePath = candidates.find((p) => existsSync(p));
    if (!executablePath) throw new Error("No Chromium/Chrome/Edge binary found for playwright-core.");
    return await pwc.chromium.launch({ headless: true, executablePath });
  }
}

const browser = await launchBrowser();
const report = { url: targetUrl, viewports: [], summary: { pass: 0, warn: 0, fail: 0 } };

try {
  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("console", (msg) => { if (msg.type() === "error") consoleErrors.push(msg.text()); });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    const res = await page.goto(targetUrl, { waitUntil: "load", timeout: 15000 });
    await page.waitForLoadState("networkidle", { timeout: 2500 }).catch(() => {});
    await page.waitForTimeout(350);
    const status = res?.status() ?? 0;

    const checks = await page.evaluate(() => {
      const vw = window.innerWidth;
      const overflow = document.documentElement.scrollWidth > vw + 1;

      const edgeText = [];
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (!node.textContent?.trim()) continue;
        const el = node.parentElement;
        if (!el || el.closest("[aria-hidden='true'], [hidden], .sr-only, .v-mq, [data-marquee='true']")) continue;
        const st = getComputedStyle(el);
        if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.left < 12 || r.right > vw - 12) edgeText.push({ tag: el.tagName, text: node.textContent.trim().slice(0, 32), left: Math.round(r.left), right: Math.round(r.right) });
      }

      const unevenContainers = [];
      document.querySelectorAll("main > section, header > nav, footer > div").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.width >= vw - 2) return;
        const diff = Math.abs(r.left - (vw - r.right));
        if (diff > 16) unevenContainers.push({ tag: el.tagName, id: el.id || el.className, diff: Math.round(diff) });
      });

      const sections = [...document.querySelectorAll("main > section, footer")].filter((el) => el.getBoundingClientRect().height > 0);
      const largeGaps = [];
      for (let i = 1; i < sections.length; i++) {
        const gap = sections[i].getBoundingClientRect().top - sections[i - 1].getBoundingClientRect().bottom;
        if (gap > 320) largeGaps.push(Math.round(gap));
      }

      const badImages = [...document.querySelectorAll("img")].filter((img) => img.getAttribute("alt") === null || !img.getAttribute("width") || !img.getAttribute("height")).map((i) => i.src);
      const deadControls = [
        ...document.querySelectorAll("a[href='#'], a[href=''], a[href^='javascript:'], [onclick=''], [onclick='return false']"),
      ].length;

      const cssViolations = [];
      const walkRules = (list) => {
        for (const rule of list || []) {
          if (rule.cssRules) { walkRules(rule.cssRules); continue; }
          if (!rule.selectorText) continue;
          const css = rule.cssText || "";
          if (/transition\s*:[^;]*\ball\b/i.test(css)) cssViolations.push("transition: all -> " + rule.selectorText);
          if (/:hover[^{]*\{[^}]*font-weight/i.test(css)) cssViolations.push("hover font-weight -> " + rule.selectorText);
        }
      };
      for (const sheet of document.styleSheets) {
        try { walkRules(sheet.cssRules); } catch { continue; }
      }
      document.querySelectorAll("*").forEach((el) => {
        const cs = getComputedStyle(el);
        const props = (cs.transitionProperty || "").split(",").map((s) => s.trim());
        const durs = (cs.transitionDuration || "").split(",").map((d) => parseFloat(d) || 0);
        props.forEach((p, idx) => {
          const dur = durs[idx % durs.length] || 0;
          if (dur <= 0 || !p || p === "none") return;
          if (p === "all") cssViolations.push("computed transition: all -> " + el.tagName);
          if (p === "width" || p === "height" || p === "box-shadow") {
            cssViolations.push(`computed ${p} -> ${el.tagName}`);
          }
        });
      });

      const bodyText = document.body.innerText || "";
      const emojiRegex = /[\u{1F300}-\u{1FAFF}\u2728\u2600-\u26FF]/u;
      const forbidden = /lucide-sparkles|lucide-wand-sparkles|\bSparkles\b|\bWandSparkles\b/.test(document.body.innerHTML) || emojiRegex.test(bodyText);

      return { overflow, edgeTextCount: edgeText.length, edgeText: edgeText.slice(0, 5), unevenContainers, largeGaps, badImages, deadControls, cssViolations, forbidden };
    });

    const items = [
      { check: "http_status", status: status >= 200 && status < 400 ? "PASS" : "FAIL", detail: `HTTP ${status}` },
      { check: "console_errors", status: consoleErrors.length === 0 ? "PASS" : "FAIL", detail: consoleErrors.slice(0, 3).join("; ") || "0" },
      { check: "horizontal_overflow", status: checks.overflow ? "FAIL" : "PASS", detail: checks.overflow ? "scrollWidth > innerWidth" : "ok" },
      { check: "edge_clearance_12px", status: checks.edgeTextCount === 0 ? "PASS" : "WARN", detail: `${checks.edgeTextCount} edge hits` },
      { check: "even_margins_16px", status: checks.unevenContainers.length === 0 ? "PASS" : "WARN", detail: `${checks.unevenContainers.length} uneven` },
      { check: "vertical_gaps_320px", status: checks.largeGaps.length === 0 ? "PASS" : "WARN", detail: checks.largeGaps.join(",") || "ok" },
      { check: "image_attrs", status: checks.badImages.length === 0 ? "PASS" : "FAIL", detail: `${checks.badImages.length} bad` },
      { check: "dead_controls", status: checks.deadControls === 0 ? "PASS" : "FAIL", detail: `${checks.deadControls} dead` },
      { check: "gpu_only_css", status: checks.cssViolations.length === 0 ? "PASS" : "FAIL", detail: checks.cssViolations.join("; ") || "ok" },
      { check: "no_sparkles_emoji", status: checks.forbidden ? "FAIL" : "PASS", detail: checks.forbidden ? "found forbidden token" : "clean" },
    ];

    items.forEach((it) => report.summary[it.status.toLowerCase()]++);
    report.viewports.push({ viewport: `${vp.name} (${vp.width}x${vp.height})`, items, extra: { edgeText: checks.edgeText, unevenContainers: checks.unevenContainers } });
    await context.close();
  }
} finally {
  await browser.close();
}

if (jsonOnly) {
  console.log(JSON.stringify(report, null, 2));
} else {
  console.log(JSON.stringify(report, null, 2));
  console.log("\n=== AUDIT SUMMARY ===");
  for (const vp of report.viewports) {
    console.log(`\n[${vp.viewport}]`);
    console.table(vp.items);
  }
  console.log(`Totals -> PASS: ${report.summary.pass}, WARN: ${report.summary.warn}, FAIL: ${report.summary.fail}`);
}

process.exit(report.summary.fail > 0 ? 1 : 0);
