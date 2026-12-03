/**
 * Post-build step: gives every public route its own static HTML file with
 * route-specific metadata, so link previews and crawlers see the right head
 * before the Vue app hydrates. Also emits sitemap.xml and 404.html.
 */
import fs from "node:fs";
import path from "node:path";
import { ROUTES, SITE } from "../src/data/site.js";
import { buildJsonLd } from "../src/data/seo.js";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const indexPath = path.join(dist, "index.html");

if (!fs.existsSync(indexPath)) {
  console.error("dist/index.html not found. Run vite build first.");
  process.exit(1);
}

const template = fs.readFileSync(indexPath, "utf8");
const START = "<!-- SEO_META_START -->";
const END = "<!-- SEO_META_END -->";

// Recover the Vite base (for example "/" or "/SUNREVO-SOLAR/") from the
// emitted asset URLs so preload hints also work on repository deployments.
const baseMatch = template.match(/(?:src|href)="([^"]*?\/)assets\//);
const assetBase = baseMatch ? baseMatch[1] : "/";

const pageHeroes = {
  "/about": "page-about.webp",
  "/services": "page-services.webp",
  "/projects": "page-projects.webp",
  "/contact": "page-contact.webp",
  "/inquire": "page-inquire.webp",
};

const routeComponents = {
  "/": "src/components/Home.vue",
  "/about": "src/components/AboutUs.vue",
  "/services": "src/components/Services.vue",
  "/projects": "src/components/Projects.vue",
  "/contact": "src/components/Contact.vue",
  "/inquire": "src/components/Inquire.vue",
  "/privacy": "src/components/Privacy.vue",
};

const manifestPath = path.join(dist, ".vite", "manifest.json");
const manifest = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, "utf8"))
  : {};

function modulePreloads(routePath) {
  const files = new Set();

  function add(key) {
    const entry = manifest[key];
    if (!entry || !entry.file || entry.isEntry || files.has(entry.file)) return;
    files.add(entry.file);
    for (const imported of entry.imports || []) add(imported);
  }

  add(routeComponents[routePath]);

  return [...files]
    .map(
      (file) =>
        `<link rel="modulepreload" crossorigin href="${assetBase}${file}" />`,
    )
    .join("\n    ");
}

if (!template.includes(START) || !template.includes(END)) {
  console.error("SEO markers missing from dist/index.html.");
  process.exit(1);
}

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const canonicalUrl = (routePath) =>
  `${SITE.url}${routePath === "/" ? "/" : routePath}`;

function metaBlock(routePath) {
  const meta = ROUTES[routePath];
  const canonical = canonicalUrl(routePath);
  const image = `${SITE.url}${meta.image}`;
  const robots =
    meta.robots ||
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const jsonLd = JSON.stringify(buildJsonLd(routePath)).replaceAll("<", "\\u003c");
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const imageAlt = escapeHtml(`${SITE.name} — ${meta.label}`);

  const preload =
    routePath === "/"
      ? `<link rel="preload" as="image" type="image/avif" href="${assetBase}images/opt/hero-mobile.avif" media="(max-width: 767px)" fetchpriority="high" />
    <link rel="preload" as="image" type="image/avif" imagesrcset="${assetBase}images/opt/hero-960.avif 960w, ${assetBase}images/opt/hero-1440.avif 1440w, ${assetBase}images/opt/hero-1920.avif 1920w" imagesizes="100vw" media="(min-width: 768px)" fetchpriority="high" />`
      : pageHeroes[routePath]
        ? (() => {
            const base = pageHeroes[routePath].replace(/\.webp$/, "");
            return `<link rel="preload" as="image" type="image/avif" href="${assetBase}images/opt/${base}-mobile.avif" media="(max-width: 767px)" fetchpriority="high" />
    <link rel="preload" as="image" type="image/avif" href="${assetBase}images/opt/${base}.avif" media="(min-width: 768px)" fetchpriority="high" />`;
          })()
        : "";

  return `${START}
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="robots" content="${robots}" />
    <meta name="author" content="${escapeHtml(SITE.legalName)}" />
    <link rel="canonical" href="${canonical}" />
    ${preload}
    ${modulePreloads(routePath)}
    <meta property="og:site_name" content="${escapeHtml(SITE.name)}" />
    <meta property="og:locale" content="en_KE" />
    <meta property="og:type" content="${meta.type || "website"}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${imageAlt}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${description}" />
    <meta name="twitter:image" content="${image}" />
    <meta name="twitter:image:alt" content="${imageAlt}" />
    <script type="application/ld+json" id="route-jsonld">${jsonLd}</script>
    ${END}`;
}

function notFoundBlock() {
  return `${START}
    <title>Page Not Found | SunRevo Solar</title>
    <meta name="description" content="The page you are looking for could not be found. Return to SunRevo Solar or contact our team for help." />
    <meta name="robots" content="noindex, follow" />
    ${END}`;
}

function withMeta(block) {
  const start = template.indexOf(START);
  const end = template.indexOf(END) + END.length;
  return `${template.slice(0, start)}${block}${template.slice(end)}`;
}

function writeRoute(routePath, html) {
  const clean = routePath === "/" ? "" : routePath.replace(/^\//, "");
  const flatFile = clean ? path.join(dist, `${clean}.html`) : indexPath;

  fs.writeFileSync(flatFile, html, "utf8");

  if (clean) {
    const dir = path.join(dist, clean);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html, "utf8");
  }
}

/* Route HTML files */
for (const routePath of Object.keys(ROUTES)) {
  writeRoute(routePath, withMeta(metaBlock(routePath)));
}

/* GitHub Pages SPA fallback */
fs.writeFileSync(path.join(dist, "404.html"), withMeta(notFoundBlock()), "utf8");

/* Sitemap */
const today = new Date().toISOString().slice(0, 10);
const urls = Object.entries(ROUTES)
  .filter(([, meta]) => !meta.noindex)
  .map(
    ([routePath, meta]) => `  <url>
    <loc>${canonicalUrl(routePath)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${meta.changefreq || "monthly"}</changefreq>
    <priority>${meta.priority || "0.5"}</priority>
  </url>`,
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap, "utf8");

/* Robots */
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`,
  "utf8",
);

/* Prevent Jekyll processing on GitHub Pages */
fs.writeFileSync(path.join(dist, ".nojekyll"), "", "utf8");

/* Drop the original photography copied from public/; only the optimized
   derivatives are referenced by the site. */
const imagesDir = path.join(dist, "images");
let removedImages = 0;
let removedBytes = 0;

for (const entry of fs.readdirSync(imagesDir, { withFileTypes: true })) {
  if (!entry.isFile()) continue;

  const file = path.join(imagesDir, entry.name);
  removedBytes += fs.statSync(file).size;
  fs.rmSync(file, { force: true });
  removedImages += 1;
}

const routeCount = Object.keys(ROUTES).length;
console.log(
  `Generated static HTML for ${routeCount} routes + 404, sitemap.xml and robots.txt.`,
);
console.log(
  `Removed ${removedImages} unused source images (${(removedBytes / 1024 / 1024).toFixed(2)} MB) from dist.`,
);
