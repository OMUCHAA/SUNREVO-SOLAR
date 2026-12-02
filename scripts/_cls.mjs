import { chromium } from "playwright-core";

const browser = await chromium.launch({
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const context = await browser.newContext({
  viewport: { width: 412, height: 823 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();
const client = await context.newCDPSession(page);
await client.send("Network.enable");
await client.send("Network.emulateNetworkConditions", {
  offline: false,
  latency: 150,
  downloadThroughput: (1.6 * 1024 * 1024) / 8,
  uploadThroughput: (750 * 1024) / 8,
});
await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });

await page.addInitScript(() => {
  window.__shifts = [];
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      window.__shifts.push({
        value: entry.value,
        hadRecentInput: entry.hadRecentInput,
        startTime: Math.round(entry.startTime),
        sources: (entry.sources || []).map((source) => ({
          node: source.node
            ? (source.node.outerHTML || source.node.nodeName || "").slice(0, 180)
            : null,
          previousRect: source.previousRect,
          currentRect: source.currentRect,
        })),
      });
    }
  }).observe({ type: "layout-shift", buffered: true });
});

await page.goto("http://localhost:4173/", { waitUntil: "load" });
await page.waitForTimeout(8000);

const shifts = await page.evaluate(() => window.__shifts);
console.log(JSON.stringify(shifts, null, 2));

const metrics = await page.evaluate(() => ({
  lcp: performance.getEntriesByType("largest-contentful-paint").at(-1)?.startTime,
  fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
  fonts: [...document.fonts].map((font) => ({
    family: font.family,
    status: font.status,
  })),
  images: [...document.images].map((img) => ({
    src: img.getAttribute("src"),
    complete: img.complete,
    natural: [img.naturalWidth, img.naturalHeight],
    rect: [Math.round(img.getBoundingClientRect().width), Math.round(img.getBoundingClientRect().height)],
  })),
}));
console.log(JSON.stringify(metrics, null, 2));

await browser.close();
