import { SITE, FAQS, SERVICES, PROJECTS, ROUTES } from "./site.js";

export const absoluteUrl = (path = "/") =>
  `${SITE.url.replace(/\/$/, "")}${path === "/" ? "/" : path}`;

const organizationId = `${SITE.url}/#organization`;
const websiteId = `${SITE.url}/#website`;

const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: SITE.legalName,
  alternateName: SITE.name,
  url: `${SITE.url}/`,
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl(SITE.logoSquare),
    width: 512,
    height: 512,
  },
  description: SITE.description,
  parentOrganization: {
    "@type": "Organization",
    name: SITE.parent,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mombasa",
    addressCountry: "KE",
  },
  areaServed: {
    "@type": "Country",
    name: "Kenya",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: SITE.phoneHref.replace("tel:", ""),
      email: SITE.email,
      contactType: "sales",
      areaServed: "KE",
      availableLanguage: "English",
    },
    {
      "@type": "ContactPoint",
      telephone: SITE.phoneHref.replace("tel:", ""),
      email: SITE.email,
      contactType: "customer support",
      areaServed: "KE",
      availableLanguage: "English",
    },
  ],
};

const website = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${SITE.url}/`,
  name: SITE.name,
  description: SITE.description,
  publisher: { "@id": organizationId },
  inLanguage: "en-KE",
};

const webPage = (path, type = "WebPage") => ({
  "@type": type,
  "@id": `${absoluteUrl(path)}#webpage`,
  url: absoluteUrl(path),
  name: ROUTES[path].title,
  description: ROUTES[path].description,
  isPartOf: { "@id": websiteId },
  about: { "@id": organizationId },
  inLanguage: "en-KE",
});

const breadcrumb = (path) => {
  const meta = ROUTES[path];
  if (!meta?.breadcrumb?.length) return null;

  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: meta.breadcrumb.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
};

const faqSchema = {
  "@type": "FAQPage",
  "@id": `${SITE.url}/#faq`,
  // The home page renders the first six FAQs; the schema must match what is
  // actually visible on the page.
  mainEntity: FAQS.slice(0, 6).map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const servicesSchema = {
  "@type": "ItemList",
  "@id": `${absoluteUrl("/services")}#services`,
  name: "Solar services offered by SunRevo",
  itemListElement: SERVICES.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      serviceType: service.title,
      provider: { "@id": organizationId },
      areaServed: { "@type": "Country", name: "Kenya" },
      url: `${absoluteUrl("/services")}#${service.id}`,
    },
  })),
};

const projectsSchema = {
  "@type": "ItemList",
  "@id": `${absoluteUrl("/projects")}#projects`,
  name: "Selected SunRevo solar projects",
  itemListElement: PROJECTS.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "ImageObject",
      name: project.title,
      description: project.alt,
      contentUrl: absoluteUrl(project.image),
      caption: project.category,
    },
  })),
};

export function buildJsonLd(path = "/") {
  const items = [organization, website];

  switch (path) {
    case "/":
      items.push(webPage("/"), faqSchema);
      break;
    case "/about":
      items.push(webPage("/about", "AboutPage"), breadcrumb(path));
      break;
    case "/services":
      items.push(webPage("/services"), servicesSchema, breadcrumb(path));
      break;
    case "/projects":
      items.push(webPage("/projects", "CollectionPage"), projectsSchema, breadcrumb(path));
      break;
    case "/contact":
      items.push(webPage("/contact", "ContactPage"), breadcrumb(path));
      break;
    case "/inquire":
      items.push(webPage("/inquire", "ContactPage"), breadcrumb(path));
      break;
    case "/privacy":
      items.push(webPage("/privacy"), breadcrumb(path));
      break;
    default:
      items.push(webPage("/"));
  }

  return items.filter(Boolean);
}
