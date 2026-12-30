import { fullName, studio, dial, services } from "@/content/practice";
import { origin, description } from "@/lib/site";

import { type Entry, pageAt, routeGroup } from "@/content/catalog";
export function StructuredData({ page }: { page?: Entry }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: fullName,
    description,
    url: origin,
    image: origin ? origin + "/studio.webp" : undefined,
    email: studio.email,
    telephone: dial,
    address: {
      "@type": "PostalAddress",
      streetAddress: [studio.floor, studio.building, studio.street].join(", "),
      addressLocality: studio.city,
      addressRegion: studio.region,
      postalCode: studio.postalCode,
      addressCountry: "IN",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Design and engineering services",
      itemListElement: services.map(({ title, text }) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: title, description: text },
      })),
    },
  };
  if (page && origin) {
    const parent = pageAt("/" + routeGroup(page.path));
    const trail = [
      { title: "Home", path: "/" },
      ...(parent && parent !== page ? [parent] : []),
      page,
    ];
    const detail = {
      "@context": "https://schema.org",
      "@type":
        page.kind === "article"
          ? "Article"
          : page.kind === "project"
            ? "CreativeWork"
            : page.kind === "service"
              ? "Service"
              : page.path === "/studio" ? "AboutPage" : "WebPage",
      name: page.title,
      description: page.description,
      url: origin + page.path,
      image: origin + page.image,
      ...(page.kind === "article"
        ? {
            headline: page.title,
            author: { "@type": "Organization", name: fullName, url: origin },
          }
        : {}),
      ...(page.kind === "service"
        ? { provider: { "@type": "Organization", name: fullName, url: origin } }
        : {}),
    };
    const crumbs = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: trail.map((e, i) => ({
        "@type": "ListItem",
        name: e.title,
        position: i + 1,
        item: origin + e.path,
      })),
    };
    return (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([detail, crumbs]).replace(/</g, "\\u003c"),
        }}
      />
    );
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
