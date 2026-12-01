import { absoluteUrl, serviceLocations, siteConfig, siteServices } from "@/lib/site-config";

type SeoInput = {
  title: string;
  description: string;
  path: string;
  /** Set false for pages that should not appear in search results. */
  index?: boolean;
};

/** Per-route head tags. The root route deliberately sets no og:image; every page sets its own. */
export function seo({ title, description, path, index = true }: SeoInput) {
  const url = absoluteUrl(path);
  const image = `${siteConfig.url}/og-image.jpg`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(index ? [] : [{ name: "robots", content: "noindex" }]),
      { property: "og:site_name", content: siteConfig.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Hooze Enterprises — Nigeria's Premier Digital Engineering Studio" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

/** Full Organization + ProfessionalService structured data for the homepage. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/logo.png`,
          width: 160,
          height: 160,
        },
        image: `${siteConfig.url}/og-image.jpg`,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
        email: siteConfig.contact.email,
        telephone: `+${siteConfig.contact.whatsappNumber}`,
        address: {
          "@type": "PostalAddress",
          addressCountry: "NG",
          addressRegion: "Abuja",
        },
        areaServed: [
          { "@type": "Country", name: "Nigeria" },
          ...serviceLocations.states.map((state) => ({
            "@type": "State",
            name: state,
            containedIn: { "@type": "Country", name: "Nigeria" },
          })),
        ],
        knowsAbout: siteServices.map((s) => s.name),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital Solutions",
          itemListElement: siteServices.map((service, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              "@id": `${siteConfig.url}/services#${service.id}`,
              name: service.name,
              description: service.description,
              provider: { "@id": `${siteConfig.url}/#organization` },
              areaServed: { "@type": "Country", name: "Nigeria" },
            },
          })),
        },
        sameAs: [siteConfig.productUrl],
      },
    ],
  };
}

/** Breadcrumb structured data for inner pages. */
export function breadcrumbSchema(crumbs: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
