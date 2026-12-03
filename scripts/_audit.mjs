import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");
const outDir = "C:/Users/ADMIN/AppData/Local/Temp/opencode/sunrevo-audit";
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const BASE = "http://localhost:4173";
const SITE = "https://sunrevo.co.ke";
const routes = ["/", "/about", "/services", "/projects", "/contact", "/inquire", "/privacy"];
const runtimeRoutes = [...routes, "/missing-page"];
const viewports = [
  { name: "320", width: 320, height: 568 },
  { name: "375", width: 375, height: 812 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 768 },
  { name: "1440", width: 1440, height: 900 },
];

const report = {
  static: [],
  runtime: [],
  axe: [],
  links: {},
  interactions: {},
  issues: [],
};

function issue(message) {
  report.issues.push(message);
}

function decode(value = "") {
  return value
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function readStatic(file) {
  const html = fs.readFileSync(file, "utf8");
  const meta = (attr, key) => {
    const re = new RegExp(`<meta[^>]+${attr}="${key}"[^>]+content="([^"]*)"`, "i");
    return decode(html.match(re)?.[1] || "");
  };
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "");
  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i)?.[1] || "";
  const robots = meta("name", "robots");
  const jsonRaw = html.match(/id="route-jsonld">([\s\S]*?)<\/script>/)?.[1] || "";
  let json = null;
  let jsonError = "";
  if (jsonRaw.trim()) {
    try {
      json = JSON.parse(jsonRaw);
    } catch (error) {
      jsonError = error.message;
    }
  }
  const assets = [
    ...html.matchAll(/(?:src|href)="(\/[^"]+)"/g),
    ...html.matchAll(/(?:srcset|imagesrcset)="([^"]+)"/g),
  ]
    .map((match) => match[1])
    .flatMap((value) => value.split(",").map((part) => part.trim().split(/\s+/)[0]))
    .filter((value) => value.startsWith("/") && !value.startsWith("//"));

  return { title, description: meta("name", "description"), canonical, robots, json, jsonError, assets };
}

/* ------------------------------------------------------ static HTML audit */
const htmlByRoute = {};
for (const route of routes) {
  const file = path.join("dist", route === "/" ? "index.html" : `${route.slice(1)}.html`);
  const data = readStatic(file);
  htmlByRoute[route] = data;
  const expectedCanonical = `${SITE}${route === "/" ? "/" : route}`;
  if (!data.title) issue(`static ${route}: missing title`);
  if (!data.description) issue(`static ${route}: missing description`);
  if (data.canonical !== expectedCanonical) issue(`static ${route}: canonical ${data.canonical} != ${expectedCanonical}`);
  if (!data.robots.includes("index")) issue(`static ${route}: robots not indexable (${data.robots})`);
  if (data.jsonError) issue(`static ${route}: invalid JSON-LD (${data.jsonError})`);
  if (!Array.isArray(data.json)) issue(`static ${route}: JSON-LD is not an array`);
  for (const asset of data.assets) {
    const decoded = decodeURIComponent(asset.split("?")[0]);
    const disk = path.join("dist", decoded.slice(1));
    if (!fs.existsSync(disk)) issue(`static ${route}: missing asset ${decoded}`);
  }
  report.static.push({ route, title: data.title, descriptionLength: data.description.length, canonical: data.canonical, robots: data.robots, jsonTypes: Array.isArray(data.json) ? data.json.map((item) => item["@type"]) : [], jsonError: data.jsonError });
}

const notFound = readStatic("dist/404.html");
if (!notFound.robots.includes("noindex")) issue("static 404: not noindex");
if (notFound.canonical) issue("static 404: canonical should not be present");
if (notFound.jsonError) issue(`static 404: invalid JSON-LD (${notFound.jsonError})`);
if (notFound.json !== null) issue("static 404: should not contain structured data");
if (fs.existsSync("dist/images/hero1.jpg") || fs.existsSync("dist/images/backup.jpg")) {
  issue("dist/images still contains unoptimized source photography");
}

const titles = new Map();
const descriptions = new Map();
const canonicals = new Map();
for (const route of routes) {
  const page = report.static.find((entry) => entry.route === route);
  titles.set(page.title, (titles.get(page.title) || 0) + 1);
  descriptions.set(htmlByRoute[route].description, (descriptions.get(htmlByRoute[route].description) || 0) + 1);
  canonicals.set(page.canonical, (canonicals.get(page.canonical) || 0) + 1);
}
for (const [title, count] of titles) if (count > 1) issue(`duplicate static title: ${title}`);
for (const [description, count] of descriptions) if (count > 1) issue(`duplicate static description: ${description}`);
for (const [canonical, count] of canonicals) if (count > 1) issue(`duplicate canonical: ${canonical}`);

const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
for (const route of routes) {
  const loc = `${SITE}${route === "/" ? "/" : route}`;
  if (!sitemap.includes(`<loc>${loc}</loc>`)) issue(`sitemap missing ${loc}`);
}
if (!fs.readFileSync("dist/robots.txt", "utf8").includes("Sitemap: https://sunrevo.co.ke/sitemap.xml")) {
  issue("robots.txt missing sitemap");
}

for (const route of ["/", "/about", "/services", "/projects", "/contact", "/inquire"]) {
  const image = htmlByRoute[route].canonical.replace(SITE, "");
  const og = path.join("dist", "images", "og", `og-${route === "/" ? "home" : route.slice(1)}.jpg`);
  if (!fs.existsSync(og)) issue(`missing OG image for ${route}: ${og}`);
}

/* ---------------------------------------------------------- browser setup */
const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});

async function loadPage(context, route, { scroll = true } = {}) {
  const page = await context.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("requestfailed", (request) => failedRequests.push(`${request.url()} — ${request.failure()?.errorText}`));
  const response = await page.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  if (scroll) {
    await page.evaluate(async () => {
      document.documentElement.style.scrollBehavior = "auto";
      const step = Math.max(300, Math.round(window.innerHeight * 0.8));
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 45));
      }
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 120));
      for (const img of document.images) img.loading = "eager";
      await Promise.all([...document.images].map((img) => img.complete ? Promise.resolve() : new Promise((resolve) => {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      })));
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    await page.waitForTimeout(250);
  }
  return { page, response, consoleErrors, pageErrors, failedRequests };
}

async function inspectPage(page) {
  return page.evaluate(() => {
    const meta = (attr, key) => document.querySelector(`meta[${attr}="${key}"]`)?.getAttribute("content") || "";
    const rect = (element) => {
      const r = element.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
    };
    const visible = (element) => {
      const style = getComputedStyle(element);
      const r = element.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && r.width > 0 && r.height > 0;
    };

    const headings = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((heading) => ({
      level: Number(heading.tagName.slice(1)),
      text: heading.textContent.trim().replace(/\s+/g, " "),
    }));

    const images = [...document.images].map((img) => ({
      src: img.getAttribute("src"),
      currentSrc: img.currentSrc,
      alt: img.getAttribute("alt"),
      width: img.getAttribute("width"),
      height: img.getAttribute("height"),
      loading: img.getAttribute("loading"),
      fetchpriority: img.getAttribute("fetchpriority"),
      srcset: img.getAttribute("srcset"),
      naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight,
      complete: img.complete,
      rect: rect(img),
    }));

    const links = [...document.querySelectorAll("a")].map((link) => ({
      href: link.getAttribute("href"),
      text: link.textContent.trim().replace(/\s+/g, " ").slice(0, 100),
      ariaLabel: link.getAttribute("aria-label"),
      target: link.getAttribute("target"),
      rel: link.getAttribute("rel"),
      rect: rect(link),
    }));

    const controls = [...document.querySelectorAll("input,select,textarea,button")].map((control) => ({
      tag: control.tagName.toLowerCase(),
      type: control.getAttribute("type"),
      name: control.getAttribute("name"),
      id: control.id,
      text: control.textContent.trim().replace(/\s+/g, " ").slice(0, 80),
      ariaLabel: control.getAttribute("aria-label"),
      labelled: control.labels?.length > 0,
      rect: rect(control),
    }));

    const duplicateIds = [...document.querySelectorAll("[id]")]
      .map((element) => element.id)
      .filter((id, index, all) => all.indexOf(id) !== index);

    const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const clippedByAncestor = (element) => {
      for (let node = element.parentElement; node && node !== document.body; node = node.parentElement) {
        const style = getComputedStyle(node);
        if (["hidden", "clip"].includes(style.overflowX) || ["hidden", "clip"].includes(style.overflow)) {
          return true;
        }
      }
      return false;
    };
    const outside = [...document.body.querySelectorAll("*")]
      .filter((element) => {
        if (!visible(element)) return false;
        if (element.closest(".skip-link")) return false;
        if (clippedByAncestor(element)) return false;
        const r = element.getBoundingClientRect();
        return r.left < -2 || r.right > window.innerWidth + 2;
      })
      .slice(0, 15)
      .map((element) => ({
        tag: element.tagName.toLowerCase(),
        class: typeof element.className === "string" ? element.className.slice(0, 120) : "",
        rect: rect(element),
      }));

    let json = null;
    let jsonError = "";
    try {
      json = JSON.parse(document.getElementById("route-jsonld")?.textContent || "null");
    } catch (error) {
      jsonError = error.message;
    }

    const visibleFaqs = [...document.querySelectorAll("details")].length;

    return {
      title: document.title,
      description: meta("name", "description"),
      robots: meta("name", "robots"),
      canonical: document.querySelector('link[rel="canonical"]')?.href || "",
      ogTitle: meta("property", "og:title"),
      ogImage: meta("property", "og:image"),
      ogImageAlt: meta("property", "og:image:alt"),
      twitterCard: meta("name", "twitter:card"),
      twitterImage: meta("name", "twitter:image"),
      twitterImageAlt: meta("name", "twitter:image:alt"),
      lang: document.documentElement.lang,
      h1: [...document.querySelectorAll("h1")].map((heading) => heading.textContent.trim().replace(/\s+/g, " ")),
      headings,
      images,
      links,
      controls,
      duplicateIds: [...new Set(duplicateIds)],
      overflow,
      outside,
      json,
      jsonError,
      visibleFaqs,
      main: !!document.querySelector("main"),
      footer: !!document.querySelector("footer"),
      header: !!document.querySelector("header"),
    };
  });
}

const axeResults = [];
for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    reducedMotion: "reduce",
  });
  for (const route of runtimeRoutes) {
    const { page, response, consoleErrors, pageErrors, failedRequests } = await loadPage(context, route);
    const data = await inspectPage(page);

    const expectedCanonical = `${SITE}${route === "/" ? "/" : route}`;
    if (route !== "/missing-page" && data.canonical !== expectedCanonical) issue(`${route} @${viewport.name}: canonical mismatch ${data.canonical}`);
    if (data.title !== htmlByRoute[route]?.title && route !== "/missing-page") issue(`${route} @${viewport.name}: runtime title differs from static`);
    if (data.h1.length !== 1) issue(`${route} @${viewport.name}: h1 count ${data.h1.length}`);
    if (data.overflow > 1) issue(`${route} @${viewport.name}: horizontal overflow ${data.overflow}px`);
    if (data.outside.length) issue(`${route} @${viewport.name}: ${data.outside.length} elements outside viewport`);
    if (data.duplicateIds.length) issue(`${route} @${viewport.name}: duplicate ids ${data.duplicateIds.join(", ")}`);
    if (data.jsonError) issue(`${route} @${viewport.name}: invalid runtime JSON-LD (${data.jsonError})`);
    if (route === "/missing-page") {
      if (!data.robots.includes("noindex")) issue(`404 @${viewport.name}: not noindex`);
      if (data.json !== null) issue(`404 @${viewport.name}: stale structured data retained`);
      if (data.ogTitle) issue(`404 @${viewport.name}: stale og:title retained`);
      if (data.twitterCard) issue(`404 @${viewport.name}: stale twitter metadata retained`);
      if (data.canonical) issue(`404 @${viewport.name}: canonical retained`);
    }

    if (viewport.name === "320" && route !== "/missing-page") {
      const heroImage = data.images.find((img) => img.rect.y < 500 && img.rect.width > 200 && img.fetchpriority === "high");
      if (heroImage && !/-mobile\.(avif|webp)$/.test(heroImage.currentSrc)) {
        issue(`${route} @320: LCP hero did not use mobile crop (${heroImage.currentSrc})`);
      }
    }

    const brokenImages = data.images.filter((img) => !img.complete || img.naturalWidth === 0);
    const missingAlt = data.images.filter((img) => img.alt === null || img.alt === undefined);
    const missingDimensions = data.images.filter((img) => !img.width || !img.height);
    const missingSrcset = data.images.filter((img) => !img.srcset && img.naturalWidth > 600 && img.rect.width > 0);
    const lazyAboveFold = data.images.filter((img) => img.loading === "lazy" && img.rect.y < viewport.height && img.rect.width > 100);
    const overDelivered = data.images.filter((img) => img.rect.width > 0 && img.naturalWidth > img.rect.width * 2.3 && img.naturalWidth > 500);
    if (brokenImages.length) issue(`${route} @${viewport.name}: broken images ${brokenImages.map((img) => img.src).join(", ")}`);
    if (missingAlt.length) issue(`${route} @${viewport.name}: ${missingAlt.length} images missing alt`);
    if (missingDimensions.length) issue(`${route} @${viewport.name}: images missing width/height ${missingDimensions.map((img) => img.src).join(", ")}`);
    if (lazyAboveFold.length) issue(`${route} @${viewport.name}: lazy images above fold ${lazyAboveFold.map((img) => img.src).join(", ")}`);

    const headingJumps = [];
    let previous = 0;
    for (const heading of data.headings) {
      if (previous && heading.level > previous + 1) headingJumps.push(`${previous}->${heading.level} (${heading.text.slice(0, 40)})`);
      previous = heading.level;
    }
    if (headingJumps.length) issue(`${route} @${viewport.name}: heading jumps ${headingJumps.join("; ")}`);

    const emptyLinks = data.links.filter((link) => !link.href || link.href === "#" || link.href.startsWith("javascript:"));
    if (emptyLinks.length) issue(`${route} @${viewport.name}: ${emptyLinks.length} empty links`);
    const blankLinks = data.links.filter((link) => !link.text && !link.ariaLabel);
    if (blankLinks.length) issue(`${route} @${viewport.name}: ${blankLinks.length} links without accessible name`);
    const targetBlankNoRel = data.links.filter((link) => link.target === "_blank" && !(link.rel || "").includes("noopener"));
    if (targetBlankNoRel.length) issue(`${route} @${viewport.name}: target blank missing noopener`);

    const unlabeled = data.controls.filter((control) => ["input", "select", "textarea"].includes(control.tag) && control.type !== "hidden" && !control.labelled && !control.ariaLabel);
    if (unlabeled.length) issue(`${route} @${viewport.name}: unlabeled controls ${unlabeled.map((control) => control.name).join(", ")}`);
    const unnamedButtons = data.controls.filter((control) => control.tag === "button" && !control.text && !control.ariaLabel);
    if (unnamedButtons.length) issue(`${route} @${viewport.name}: buttons without name`);

    if (data.json && Array.isArray(data.json)) {
      const faq = data.json.find((item) => item["@type"] === "FAQPage");
      if (faq && faq.mainEntity?.length !== data.visibleFaqs) {
        issue(`${route} @${viewport.name}: FAQ schema ${faq.mainEntity?.length} vs visible ${data.visibleFaqs}`);
      }
    }

    report.runtime.push({
      route,
      viewport: viewport.name,
      status: response?.status(),
      title: data.title,
      h1: data.h1,
      headings: data.headings,
      overflow: data.overflow,
      outside: data.outside,
      brokenImages: brokenImages.map((img) => img.src),
      missingAlt: missingAlt.map((img) => img.src),
      missingDimensions: missingDimensions.map((img) => img.src),
      missingSrcset: missingSrcset.map((img) => img.src),
      overDelivered: overDelivered.map((img) => ({ src: img.src, natural: `${img.naturalWidth}x${img.naturalHeight}`, displayed: `${img.rect.width}x${img.rect.height}` })),
      lazyAboveFold: lazyAboveFold.map((img) => img.src),
      consoleErrors,
      pageErrors,
      failedRequests,
      imageCount: data.images.length,
      linkCount: data.links.length,
    });

    if (consoleErrors.length) issue(`${route} @${viewport.name}: console errors ${consoleErrors.join(" | ")}`);
    if (pageErrors.length) issue(`${route} @${viewport.name}: page errors ${pageErrors.join(" | ")}`);
    if (failedRequests.length) issue(`${route} @${viewport.name}: failed requests ${failedRequests.join(" | ")}`);

    if ((viewport.name === "375" || viewport.name === "1440") && route !== "/missing-page") {
      await page.addScriptTag({ path: axePath });
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run(document, {
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] },
        });
        return result.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          help: violation.help,
          nodes: violation.nodes.slice(0, 5).map((node) => ({ target: node.target, summary: node.failureSummary })),
        }));
      });
      if (violations.length) {
        report.axe.push({ route, viewport: viewport.name, violations });
        for (const violation of violations) issue(`axe ${route} @${viewport.name}: ${violation.id} (${violation.impact})`);
      }
    }

    await page.close();
  }
  await context.close();
}

/* ------------------------------------------------------- link + hash crawl */
const allLinks = new Map();
for (const page of report.runtime) {
  // Links were collected in-browser but not persisted above; recollect from one
  // representative viewport per route instead.
}
const linkContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const linkPage = await linkContext.newPage();
for (const route of routes) {
  await linkPage.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  const hrefs = await linkPage.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")));
  for (const href of hrefs) {
    if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("http") || href === "#") continue;
    const normalized = href.split("#")[0] || "/";
    if (!allLinks.has(normalized)) allLinks.set(normalized, new Set());
    const hash = href.includes("#") ? href.slice(href.indexOf("#") + 1) : "";
    if (hash) allLinks.get(normalized).add(hash);
  }
}
for (const [route, hashes] of allLinks) {
  const response = await linkPage.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  if (!response || response.status() >= 400) issue(`internal link ${route}: HTTP ${response?.status()}`);
  const h1 = await linkPage.locator("h1").first().textContent().catch(() => "");
  for (const hash of hashes) {
    const found = await linkPage.evaluate((id) => !!document.getElementById(id), hash);
    if (!found) issue(`internal link ${route}#${hash}: anchor target missing`);
  }
  report.links[route] = { status: response?.status(), h1: h1?.trim().replace(/\s+/g, " "), hashes: [...hashes] };
}
await linkContext.close();

/* ------------------------------------------------------------ interactions */
const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
const page = await context.newPage();
await page.addInitScript(() => {
  window.open = (url) => {
    window.__openedUrl = url;
    return { opener: null };
  };
});
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });

await page.keyboard.press("Tab");
const skipFocused = await page.evaluate(() => document.activeElement?.textContent?.trim());
await page.keyboard.press("Enter");
await page.waitForTimeout(200);
const skipTarget = await page.evaluate(() => document.activeElement?.id);
report.interactions.skipLink = { focused: skipFocused, target: skipTarget };
if (skipFocused !== "Skip to main content") issue(`skip link not first focus (got ${skipFocused})`);
if (skipTarget !== "main-content") issue(`skip link did not focus main (got ${skipTarget})`);

await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.locator('button[aria-controls="mobile-menu"]').click();
await page.waitForTimeout(350);
const drawer = await page.evaluate(() => {
  const dialog = document.querySelector('[role="dialog"]');
  return {
    visible: !!dialog,
    expanded: document.querySelector('button[aria-controls="mobile-menu"]')?.getAttribute("aria-expanded"),
    activeInDialog: dialog?.contains(document.activeElement) || false,
    activeLabel: document.activeElement?.getAttribute("aria-label"),
    bodyOverflow: getComputedStyle(document.body).overflow,
  };
});
const tabLoop = [];
for (let index = 0; index < 12; index += 1) {
  await page.keyboard.press("Tab");
  tabLoop.push(await page.evaluate(() => ({ tag: document.activeElement?.tagName, label: document.activeElement?.getAttribute("aria-label") || document.activeElement?.textContent?.trim().slice(0, 30) })));
}
const focusEscaped = tabLoop.some((item) => !item.label && item.tag === "BODY");
await page.keyboard.press("Escape");
await page.waitForTimeout(350);
const drawerClosed = await page.evaluate(() => !document.querySelector('[role="dialog"]'));
report.interactions.drawer = { ...drawer, focusEscaped, drawerClosed };
if (!drawer.visible) issue("mobile drawer did not open");
if (drawer.expanded !== "true") issue("mobile drawer aria-expanded not true");
if (!drawer.activeInDialog) issue("mobile drawer focus not moved into dialog");
if (focusEscaped) issue("mobile drawer focus escaped");
if (!drawerClosed) issue("mobile drawer did not close on Escape");

await page.goto(`${BASE}/inquire`, { waitUntil: "networkidle" });
await page.locator('form button[type="submit"]').click();
await page.waitForTimeout(300);
const validation = await page.evaluate(() => ({
  alerts: [...document.querySelectorAll('[role="alert"]')].map((element) => element.textContent.trim()),
  activeName: document.activeElement?.getAttribute("name"),
  ariaInvalid: document.querySelector('[name="name"]')?.getAttribute("aria-invalid"),
}));
if (!validation.alerts.length) issue("quote form did not show validation errors");
if (validation.activeName !== "name") issue(`quote form did not focus first error (got ${validation.activeName})`);
if (validation.ariaInvalid !== "true") issue("quote form name not aria-invalid");
await page.fill('[name="name"]', "Audit User");
await page.fill('[name="phone"]', "+254 712 345 678");
await page.fill('[name="email"]', "audit@example.com");
await page.selectOption('[name="propertyType"]', "Residential");
await page.fill('[name="location"]', "Mombasa");
await page.fill('[name="message"]', "Audit enquiry.");
await page.check('[name="consent"]');
await page.locator('form button[type="submit"]').click();
await page.waitForTimeout(400);
const submission = await page.evaluate(() => ({
  openedUrl: window.__openedUrl || "",
  status: document.querySelector('[role="status"], [role="alert"]')?.textContent.trim() || "",
  fallback: document.querySelector('[role="status"] a, [role="alert"] a')?.getAttribute("href") || "",
}));
if (!submission.openedUrl.startsWith("https://wa.me/254780818238")) issue("quote form did not open correct WhatsApp URL");
if (!submission.status) issue("quote form did not show status");
report.interactions.form = { validation, submission };

// Navigation + back/forward.
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.setViewportSize({ width: 1440, height: 900 });
await page.locator('nav[aria-label="Primary"] a[href="/services"]').click();
await page.waitForTimeout(400);
const navH1 = await page.locator("h1").first().textContent();
await page.goBack();
await page.waitForTimeout(400);
const backH1 = await page.locator("h1").first().textContent();
report.interactions.navigation = { navH1: navH1?.trim(), backH1: backH1?.trim() };
if (!navH1?.includes("Solar services")) issue("primary nav did not navigate to services");
if (!backH1?.includes("Clean solar power")) issue("browser back did not restore home");

// Anchor scroll.
await page.goto(`${BASE}/services`, { waitUntil: "networkidle" });
await page.locator('nav[aria-label="Solar services"] a[href="/services#backup"]').click();
await page.waitForTimeout(1800);
const anchor = await page.evaluate(() => ({
  hash: location.hash,
  top: document.getElementById("backup")?.getBoundingClientRect().top,
  scrollY: window.scrollY,
}));
report.interactions.anchor = anchor;
if (anchor.hash !== "#backup" || anchor.top === undefined || Math.abs(anchor.top) > 160) issue(`anchor scroll off (${JSON.stringify(anchor)})`);

// Keyboard focus visibility.
await page.goto(`${BASE}/`, { waitUntil: "networkidle" });
await page.keyboard.press("Tab");
const focusStyle = await page.evaluate(() => {
  const style = getComputedStyle(document.activeElement);
  return { outlineWidth: style.outlineWidth, outlineStyle: style.outlineStyle, outlineColor: style.outlineColor };
});
report.interactions.focusStyle = focusStyle;
if (focusStyle.outlineWidth === "0px" && focusStyle.outlineStyle === "none") issue("keyboard focus has no visible outline");

await context.close();

/* --------------------------------------------------------------- reduced motion */
const reducedContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
const reducedPage = await reducedContext.newPage();
await reducedPage.goto(`${BASE}/`, { waitUntil: "networkidle" });
const reduced = await reducedPage.evaluate(() => {
  const reveals = [...document.querySelectorAll(".reveal")];
  return {
    count: reveals.length,
    hidden: reveals.filter((element) => getComputedStyle(element).opacity !== "1").length,
  };
});
report.interactions.reducedMotion = reduced;
if (reduced.hidden) issue(`reduced motion: ${reduced.hidden}/${reduced.count} reveal elements hidden`);
await reducedContext.close();

/* ------------------------------------------------------------- screenshots */
const shotContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
for (const route of runtimeRoutes) {
  const shotPage = await shotContext.newPage();
  await shotPage.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await shotPage.waitForTimeout(300);
  const name = route === "/" ? "home" : route.slice(1);
  await shotPage.screenshot({ path: path.join(outDir, `desktop-${name}.png`), fullPage: true });
  await shotPage.close();
}
await shotContext.close();

const mobileShotContext = await browser.newContext({ viewport: { width: 375, height: 812 }, reducedMotion: "reduce" });
for (const route of runtimeRoutes) {
  const shotPage = await mobileShotContext.newPage();
  await shotPage.goto(`${BASE}${route}`, { waitUntil: "networkidle" });
  await shotPage.waitForTimeout(300);
  const name = route === "/" ? "home" : route.slice(1);
  await shotPage.screenshot({ path: path.join(outDir, `mobile-${name}.png`), fullPage: true });
  await shotPage.close();
}
await mobileShotContext.close();

await browser.close();

fs.writeFileSync(path.join(outDir, "audit.json"), JSON.stringify(report, null, 2));
console.log(`Audit output: ${outDir}`);
console.log(`Issues: ${report.issues.length}`);
for (const item of report.issues) console.log(` - ${item}`);
console.log(`\nAxe violations: ${report.axe.length}`);
for (const group of report.axe) {
  console.log(` ${group.route} @${group.viewport}`);
  for (const violation of group.violations) console.log(`  - ${violation.id} (${violation.impact}): ${violation.help}`);
}
console.log(`\nInteractions: ${JSON.stringify(report.interactions, null, 2)}`);
