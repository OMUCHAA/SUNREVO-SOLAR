import { watchEffect } from "vue";
import { SITE, ROUTES } from "../data/site";
import { buildJsonLd } from "../data/seo";

function upsertMeta(attribute, key, content) {
  if (!content) return;

  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

export function useNoindex(title = "Page Not Found | SunRevo Solar") {
  if (typeof document === "undefined") return;

  watchEffect(() => {
    document.title = title;
    upsertMeta("name", "robots", "noindex, follow");
    upsertMeta(
      "name",
      "description",
      "The page you are looking for could not be found. Return to SunRevo Solar or contact our team for help.",
    );

    document.head.querySelector('link[rel="canonical"]')?.remove();
    document.getElementById("route-jsonld")?.remove();

    // Remove social metadata inherited from the previous route so a 404 is
    // never previewed as the home page.
    document.head
      .querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]')
      .forEach((element) => element.remove());
  });
}

export function useSeo(path = "/") {
  if (typeof document === "undefined") return;

  const meta = ROUTES[path];
  if (!meta) return;

  watchEffect(() => {
    const canonical = `${SITE.url}${path === "/" ? "/" : path}`;
    const image = `${SITE.url}${meta.image}`;
    const robots =
      meta.robots ||
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

    document.documentElement.lang = "en-KE";
    document.title = meta.title;

    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "robots", robots);
    upsertMeta("name", "author", SITE.legalName);

    upsertMeta("property", "og:site_name", SITE.name);
    upsertMeta("property", "og:locale", "en_KE");
    upsertMeta("property", "og:type", meta.type || "website");
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", image);
    upsertMeta("property", "og:image:width", "1200");
    upsertMeta("property", "og:image:height", "630");
    upsertMeta("property", "og:image:alt", `${SITE.name} — ${meta.label}`);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", image);
    upsertMeta("name", "twitter:image:alt", `${SITE.name} — ${meta.label}`);

    upsertLink("canonical", canonical);

    let script = document.getElementById("route-jsonld");

    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "route-jsonld";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(buildJsonLd(path));
  });
}
