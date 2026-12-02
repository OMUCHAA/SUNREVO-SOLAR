import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");
const outDir = "C:/Users/ADMIN/AppData/Local/Temp/opencode/sunrevo-shots";
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const BASE = "http://localhost:4173";
const routes = [
  "/",
  "/about",
  "/services",
  "/projects",
  "/contact",
  "/inquire",
  "/privacy",
  "/missing-page",
];
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 375, height: 812 },
  { name: "small", width: 320, height: 568 },
];

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

const report = { pages: [], issues: [], axe: [] };

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();

  for (const route of routes) {
    const consoleErrors = [];
    const pageErrors = [];
    const failedRequests = [];
    const onConsole = (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    };
    const onPageError = (error) => pageErrors.push(error.message);
    const onRequestFailed = (request) =>
      failedRequests.push(`${request.url()} — ${request.failure()?.errorText}`);
    page.on("console", onConsole);
    page.on("pageerror", onPageError);
    page.on("requestfailed", onRequestFailed);

    const response = await page.goto(`${BASE}${route}`, {
      waitUntil: "networkidle",
    });

    // Trigger lazy images across the full page.
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = "auto";
      const step = Math.round(window.innerHeight * 0.75);
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 200));

      for (const img of document.images) img.loading = "eager";
      await Promise.all(
        [...document.images].map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
              }),
        ),
      );

      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(500);

    const data = await page.evaluate(() => {
      const meta = (selector) =>
        document.querySelector(selector)?.getAttribute("content") || "";
      const images = [...document.images].map((img) => ({
        src: img.getAttribute("src"),
        alt: img.getAttribute("alt"),
        complete: img.complete,
        naturalWidth: img.naturalWidth,
        loading: img.getAttribute("loading"),
      }));
      const overflow =
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth;
      const blankLinks = [...document.querySelectorAll("a")].filter(
        (a) => !a.textContent.trim() && !a.getAttribute("aria-label"),
      ).length;
      const targetBlankNoRel = [...document.querySelectorAll('a[target="_blank"]')]
        .filter((a) => !(a.getAttribute("rel") || "").includes("noopener"))
        .map((a) => a.getAttribute("href"));

      return {
        title: document.title,
        description: meta('meta[name="description"]'),
        robots: meta('meta[name="robots"]'),
        canonical: document.querySelector('link[rel="canonical"]')?.href || "",
        ogImage: meta('meta[property="og:image"]'),
        h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim()),
        lang: document.documentElement.lang,
        overflow,
        images,
        blankLinks,
        targetBlankNoRel,
        jsonLd: !!document.getElementById("route-jsonld"),
      };
    });

    const brokenImages = data.images.filter(
      (img) => !img.complete || img.naturalWidth === 0,
    );
    const missingAlt = data.images.filter(
      (img) => img.alt === null || img.alt === undefined,
    );

    const pageResult = {
      viewport: viewport.name,
      route,
      status: response?.status(),
      ...data,
      brokenImages,
      missingAlt,
      consoleErrors,
      pageErrors,
      failedRequests,
    };
    report.pages.push(pageResult);

    if (consoleErrors.length) report.issues.push(`${route} console: ${consoleErrors.join(" | ")}`);
    if (pageErrors.length) report.issues.push(`${route} pageerror: ${pageErrors.join(" | ")}`);
    if (failedRequests.length) report.issues.push(`${route} failed: ${failedRequests.join(" | ")}`);
    if (brokenImages.length) report.issues.push(`${route} broken images: ${brokenImages.map((i) => i.src).join(", ")}`);
    if (missingAlt.length) report.issues.push(`${route} images missing alt: ${missingAlt.length}`);
    if (data.overflow > 1) report.issues.push(`${route} horizontal overflow ${data.overflow}px @${viewport.name}`);
    if (data.h1.length !== 1) report.issues.push(`${route} h1 count ${data.h1.length} @${viewport.name}`);
    if (!data.title) report.issues.push(`${route} missing title`);
    if (!data.description) report.issues.push(`${route} missing description`);
    if (data.blankLinks) report.issues.push(`${route} blank links ${data.blankLinks}`);
    if (data.targetBlankNoRel.length) report.issues.push(`${route} target blank missing noopener: ${data.targetBlankNoRel.join(", ")}`);

    // Screenshots for visual review.
    const shotName = `${viewport.name}-${route === "/" ? "home" : route.replace(/\//g, "")}.png`;
    if (
      ["desktop", "mobile"].includes(viewport.name) &&
      ["/", "/about", "/services", "/projects", "/contact", "/inquire", "/privacy", "/missing-page"].includes(route)
    ) {
      await page.screenshot({
        path: path.join(outDir, shotName),
        fullPage: true,
      });
    }

    // Axe audit on key routes at desktop and mobile.
    if (
      ["/", "/services", "/contact", "/inquire"].includes(route) &&
      ["desktop", "mobile"].includes(viewport.name)
    ) {
      await page.addScriptTag({ path: axePath });
      const results = await page.evaluate(async () => {
        const result = await window.axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
          },
        });
        return result.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.slice(0, 4).map((node) => ({
            target: node.target,
            summary: node.failureSummary,
          })),
        }));
      });
      if (results.length) {
        report.axe.push({ route, viewport: viewport.name, violations: results });
      }
    }

    page.off("console", onConsole);
    page.off("pageerror", onPageError);
    page.off("requestfailed", onRequestFailed);
  }

  await context.close();
}

/* Interaction tests: mobile drawer + quote form */
const context = await browser.newContext({
  viewport: { width: 375, height: 812 },
});
const page = await context.newPage();
await page.addInitScript(() => {
  window.open = (url) => {
    window.__openedUrl = url;
    return { opener: null };
  };
});
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

const menuButton = page.locator('button[aria-controls="mobile-menu"]');
await menuButton.click();
await page.waitForTimeout(400);
const drawer = await page.evaluate(() => {
  const dialog = document.querySelector('[role="dialog"]');
  return {
    visible: !!dialog,
    expanded: document
      .querySelector('button[aria-controls="mobile-menu"]')
      ?.getAttribute("aria-expanded"),
    activeInDialog: dialog?.contains(document.activeElement) || false,
    activeLabel: document.activeElement?.getAttribute("aria-label"),
    bodyOverflow: getComputedStyle(document.body).overflow,
  };
});
await page.screenshot({
  path: path.join(outDir, "mobile-menu-open.png"),
});
await page.keyboard.press("Escape");
await page.waitForTimeout(400);
const drawerClosed = await page.evaluate(
  () => !document.querySelector('[role="dialog"]'),
);

await page.goto(`${BASE}/inquire`, { waitUntil: "networkidle" });
await page.locator('form button[type="submit"]').click();
await page.waitForTimeout(300);
const validation = await page.evaluate(() => ({
  alerts: [...document.querySelectorAll('[role="alert"]')].map((el) =>
    el.textContent.trim(),
  ),
  activeName: document.activeElement?.getAttribute("name"),
  ariaInvalid: document
    .querySelector('[name="name"]')
    ?.getAttribute("aria-invalid"),
}));

await page.fill('[name="name"]', "Test User");
await page.fill('[name="phone"]', "+254 712 345 678");
await page.fill('[name="email"]', "test@example.com");
await page.selectOption('[name="propertyType"]', "Residential");
await page.fill('[name="location"]', "Mombasa");
await page.fill('[name="message"]', "Test enquiry for a 5kW hybrid system.");
await page.check('[name="consent"]');
await page.locator('form button[type="submit"]').click();
await page.waitForTimeout(400);
const submission = await page.evaluate(() => ({
  openedUrl: window.__openedUrl || "",
  status: document.querySelector('[role="status"], [role="alert"]')?.textContent.trim() || "",
  fallback: document
    .querySelector('[role="status"] a, [role="alert"] a')
    ?.getAttribute("href") || "",
}));

report.interactions = { drawer, drawerClosed, validation, submission };
if (!drawer.visible) report.issues.push("Mobile drawer did not open");
if (drawer.expanded !== "true") report.issues.push("Mobile drawer aria-expanded not true");
if (!drawer.activeInDialog) report.issues.push("Focus not moved into mobile drawer");
if (!drawerClosed) report.issues.push("Mobile drawer did not close on Escape");
if (!validation.alerts.length) report.issues.push("Form validation did not show errors");
if (validation.activeName !== "name") report.issues.push(`Form did not focus first error (got ${validation.activeName})`);
if (!submission.openedUrl.startsWith("https://wa.me/")) report.issues.push("Quote form did not open WhatsApp URL");
if (!submission.status) report.issues.push("Quote form did not show status message");

await context.close();
await browser.close();

fs.writeFileSync(
  path.join(outDir, "report.json"),
  JSON.stringify(report, null, 2),
);

console.log(`Screenshots and report saved to ${outDir}`);
console.log(`Issues: ${report.issues.length}`);
for (const issue of report.issues) console.log(` - ${issue}`);
console.log(`Axe groups: ${report.axe.length}`);
for (const group of report.axe) {
  console.log(`\n${group.route} @${group.viewport}`);
  for (const violation of group.violations) {
    console.log(` - [${violation.impact}] ${violation.id}: ${violation.help}`);
    for (const node of violation.nodes) console.log(`   ${node.target.join(" ")}`);
  }
}
console.log(`\nInteractions: ${JSON.stringify(report.interactions, null, 2)}`);
