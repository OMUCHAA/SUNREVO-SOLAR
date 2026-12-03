/**
 * Generates optimized site imagery from the original photography in
 * public/images. Run with: npm run images
 *
 * Outputs:
 *   public/images/opt/*.webp  – responsive site imagery, logos, icons
 *   public/images/og/*.jpg    – 1200x630 social preview cards
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "public", "images");
const optDir = path.join(srcDir, "opt");
const ogDir = path.join(srcDir, "og");

for (const dir of [optDir, ogDir]) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

const src = (file) => path.join(srcDir, file);
const opt = (file) => path.join(optDir, file);
const og = (file) => path.join(ogDir, file);

const resize = (file, width, height, position = "centre") =>
  sharp(src(file)).resize(width, height, { fit: "cover", position });

async function webp(file, out, width, height, { quality = 80, position } = {}) {
  await resize(file, width, height, position)
    .webp({ quality, effort: 5, smartSubsample: true })
    .toFile(opt(out));
  return out;
}

async function avif(file, out, width, height, { quality = 55, position } = {}) {
  await resize(file, width, height, position)
    .avif({ quality, effort: 4 })
    .toFile(opt(out));
  return out;
}

/* ---------------------------------------------------------------- hero */
const heroWidths = [
  [960, 605],
  [1440, 908],
  [1920, 1210],
];

for (const [width, height] of heroWidths) {
  await webp("hero1.jpg", `hero-${width}.webp`, width, height, {
    quality: 82,
  });
  await avif("hero1.jpg", `hero-${width}.avif`, width, height, {
    quality: 58,
  });
}

await webp("hero1.jpg", "hero-mobile.webp", 900, 1200, {
  quality: 80,
  position: "centre",
});
await avif("hero1.jpg", "hero-mobile.avif", 900, 1200, {
  quality: 55,
  position: "centre",
});

/* ----------------------------------------------------------- page heroes */
const pages = [
  ["page-about.webp", "home1.webp"],
  ["page-services.webp", "installationn2.webp"],
  ["page-projects.webp", "backup.jpg"],
  ["page-contact.webp", "home2.jpg"],
  ["page-inquire.webp", "sunrevoproject2.webp"],
];

for (const [out, source] of pages) {
  const base = out.replace(/\.webp$/, "");

  // Desktop banner and a portrait crop that keeps file weight down on phones.
  await webp(source, out, 1280, 560, { quality: 70 });
  await avif(source, `${base}.avif`, 1280, 560, { quality: 46 });
  await webp(source, `${base}-mobile.webp`, 720, 900, { quality: 74 });
  await avif(source, `${base}-mobile.avif`, 720, 900, { quality: 45 });
}

/* -------------------------------------------------------------- services */
const services = [
  ["service-installation.webp", "installation.webp"],
  ["service-design.webp", "home1.webp"],
  ["service-maintenance.webp", "repair.webp"],
  ["service-audit.webp", "energyaudit.webp"],
  ["service-equipment.webp", "waterheater.webp"],
  ["service-backup.webp", "sunrevoproject2.webp"],
];

for (const [out, source] of services) {
  await webp(source, out, 800, 500, { quality: 76 });
  await webp(source, out.replace(/\.webp$/, "-400.webp"), 400, 250, {
    quality: 78,
  });
}

/* -------------------------------------------------------------- projects */
const projects = [
  ["project-battery.webp", "sunrevoproject1.webp"],
  ["project-backup.webp", "sunrevoproject22.jpg"],
  ["project-water-heater.webp", "waterheater.webp"],
  ["project-microgrid.webp", "ourservices4.webp"],
  ["project-rooftop.webp", "installation2.webp"],
  ["project-ground-mount.webp", "backup.jpg"],
];

for (const [out, source] of projects) {
  await webp(source, out, 800, 600, { quality: 72 });
  await webp(source, out.replace(/\.webp$/, "-400.webp"), 400, 300, {
    quality: 74,
  });
}

/* ----------------------------------------------------------- editorial */
await webp("home1.webp", "about-story.webp", 1000, 750, { quality: 74 });
await webp("home1.webp", "about-story-500.webp", 500, 375, { quality: 76 });

await webp("ourservices44.webp", "sustainability.webp", 1000, 750, {
  quality: 74,
});
await webp("ourservices44.webp", "sustainability-500.webp", 500, 375, {
  quality: 76,
});

await webp("hero1.jpg", "cta-solar.webp", 1600, 700, { quality: 72 });
await webp("hero1.jpg", "cta-solar-800.webp", 800, 350, { quality: 74 });

/* ------------------------------------------------------------------ logo */
/**
 * The PNG logo already has a transparent background. Derive a light version
 * for the dark footer: blue lettering becomes white while the amber sun mark
 * is preserved.
 */
async function buildLogo() {
  const { data, info } = await sharp(src("LogoSunrevo.png"))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const channels = info.channels;
  const pixelCount = info.width * info.height;
  const light = Buffer.from(data);

  for (let i = 0; i < pixelCount; i += 1) {
    const index = i * channels;
    const r = data[index];
    const b = data[index + 2];

    if (data[index + 3] === 0) continue;

    // Navy/blue lettering -> white; amber sun (r > b) stays untouched.
    if (b >= r) {
      light[index] = 255;
      light[index + 1] = 255;
      light[index + 2] = 255;
    }
  }

  const raw = { width: info.width, height: info.height, channels };
  const trim = { background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 12 };

  async function writeLogo(buffer, name) {
    for (const width of [320, 160]) {
      const suffix = width === 320 ? "" : `-${width}`;
      await sharp(buffer, { raw })
        .trim(trim)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 88, alphaQuality: 100, effort: 6 })
        .toFile(opt(`logo-sunrevo${name}${suffix}.webp`));
    }
  }

  await writeLogo(data, "");
  await writeLogo(light, "-light");
}

await buildLogo();

/* ---------------------------------------------------------------- icons */
const faviconSvg = fs.readFileSync(path.join(root, "public", "favicon.svg"));

await sharp(faviconSvg, { density: 384 })
  .resize(512, 512)
  .png({ compressionLevel: 9 })
  .toFile(opt("icon-512.png"));

await sharp(faviconSvg, { density: 384 })
  .resize(192, 192)
  .png({ compressionLevel: 9 })
  .toFile(opt("icon-192.png"));

await sharp(faviconSvg, { density: 384 })
  .resize(180, 180)
  .png({ compressionLevel: 9 })
  .toFile(opt("apple-touch-icon.png"));

await sharp(faviconSvg, { density: 384 })
  .resize(32, 32)
  .png({ compressionLevel: 9 })
  .toFile(opt("favicon-32.png"));

await sharp(faviconSvg, { density: 384 })
  .resize(512, 512)
  .png({ compressionLevel: 9 })
  .toFile(opt("logo-square.png"));

/* ------------------------------------------------------------ OG images */
const escapeXml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const ogCards = [
  {
    out: "og-home.jpg",
    source: "hero1.jpg",
    kicker: "SOLAR ENERGY SOLUTIONS",
    lines: ["Clean solar power,", "engineered for Kenya."],
  },
  {
    out: "og-about.jpg",
    source: "home1.webp",
    kicker: "ABOUT SUNREVO",
    lines: ["Engineering a", "brighter Kenya."],
  },
  {
    out: "og-services.jpg",
    source: "installation.webp",
    kicker: "SOLAR SERVICES",
    lines: ["Design, installation", "and support."],
  },
  {
    out: "og-projects.jpg",
    source: "ourservices4.webp",
    kicker: "SELECTED PROJECTS",
    lines: ["Solar systems", "built for Kenya."],
  },
  {
    out: "og-contact.jpg",
    source: "home2.jpg",
    kicker: "CONTACT SUNREVO",
    lines: ["Let's talk about", "your solar project."],
  },
  {
    out: "og-inquire.jpg",
    source: "sunrevoproject2.webp",
    kicker: "REQUEST A QUOTE",
    lines: ["Plan your system", "with our team."],
  },
];

function ogOverlay({ kicker, lines }) {
  const titleLines = lines
    .map(
      (line, index) =>
        `<text x="80" y="${300 + index * 84}" font-family="Segoe UI, Arial, sans-serif" font-size="70" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`,
    )
    .join("");

  return Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#04121f" stop-opacity="0.94"/>
          <stop offset="0.55" stop-color="#04121f" stop-opacity="0.72"/>
          <stop offset="1" stop-color="#04121f" stop-opacity="0.28"/>
        </linearGradient>
        <linearGradient id="base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.55" stop-color="#04121f" stop-opacity="0"/>
          <stop offset="1" stop-color="#04121f" stop-opacity="0.88"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#shade)"/>
      <rect width="1200" height="630" fill="url(#base)"/>
      <rect x="80" y="118" width="56" height="5" rx="2.5" fill="#f4b23e"/>
      <text x="152" y="129" font-family="Segoe UI, Arial, sans-serif" font-size="23" font-weight="700" letter-spacing="4" fill="#f4b23e">${escapeXml(kicker)}</text>
      ${titleLines}
      <text x="80" y="568" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="600" fill="#d7e2ea">SunRevo Solar</text>
      <text x="1120" y="568" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="25" font-weight="600" fill="#f4b23e">sunrevo.co.ke</text>
    </svg>
  `);
}

for (const card of ogCards) {
  await sharp(src(card.source))
    .resize(1200, 630, { fit: "cover" })
    .composite([{ input: ogOverlay(card) }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(og(card.out));
}

/* ---------------------------------------------------------------- report */
const outputs = [
  ...fs.readdirSync(optDir).map((f) => path.join(optDir, f)),
  ...fs.readdirSync(ogDir).map((f) => path.join(ogDir, f)),
];

const total = outputs.reduce((sum, file) => sum + fs.statSync(file).size, 0);
console.log(
  `Generated ${outputs.length} optimized assets (${(total / 1024 / 1024).toFixed(2)} MB) in public/images/opt and public/images/og.`,
);
