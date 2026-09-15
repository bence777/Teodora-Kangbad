import { PRICES, SITE } from "../data/site";

export function absoluteUrl(path = "/") {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  return base ? `${base}${path}` : undefined;
}

export function localBusinessSchema() {
  const url = absoluteUrl("/");
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    ...(url ? { "@id": `${url}#business`, url } : {}),
    name: `${SITE.name} – ${SITE.claim}`,
    description: "Persönliche Klangmeditation mit Kristall- und tibetischen Klangschalen in Mülheim an der Ruhr sowie ausgewählte Vor-Ort-Angebote.",
    telephone: SITE.phoneE164,
    email: SITE.email,
    image: SITE.seoImage,
    priceRange: "40 €–450 €",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.street,
      postalCode: SITE.postalCode,
      addressLocality: SITE.city,
      addressCountry: "DE",
    },
    areaServed: { "@type": "City", name: SITE.city },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "15:00",
        closes: "19:00",
      },
    ],
  };
}

export function breadcrumbSchema(items) {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
  if (!base) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${base}${item.path}`,
    })),
  };
}

export function serviceSchema(service) {
  const path = `/klangmeditation/${service.slug}`;
  const url = absoluteUrl(path);
  const businessUrl = absoluteUrl("/");
  const prices = PRICES[service.id] || [];
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    ...(url ? { "@id": `${url}#service`, url } : {}),
    name: service.title,
    description: service.seoDescription,
    serviceType: service.title,
    areaServed: { "@type": "City", name: SITE.city },
    provider: {
      "@type": "LocalBusiness",
      ...(businessUrl ? { "@id": `${businessUrl}#business` } : {}),
      name: `${SITE.name} – ${SITE.claim}`,
      telephone: SITE.phoneE164,
      email: SITE.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.street,
        postalCode: SITE.postalCode,
        addressLocality: SITE.city,
        addressCountry: "DE",
      },
    },
    offers: prices.map((price) => ({
      "@type": "Offer",
      priceCurrency: "EUR",
      price: String(price.price),
      name: `${price.label} · ${price.duration}`,
      availability: "https://schema.org/InStock",
      ...(url ? { url } : {}),
    })),
  };
}

export function personSchema() {
  const url = absoluteUrl("/ueber-mich");
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    ...(url ? { "@id": `${url}#teodora-abel`, url } : {}),
    name: SITE.name,
    email: SITE.email,
    jobTitle: "Heilerziehungspflegerin",
    description: "Anbieterin für Klangmeditation und ganzheitliche Entspannung in Mülheim an der Ruhr mit Ausbildung im Bereich Kristallklangschalen.",
    knowsAbout: ["Klangmeditation", "Kristallklangschalen", "Tibetische Klangschalen", "Meditation"],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.street,
      postalCode: SITE.postalCode,
      addressLocality: SITE.city,
      addressCountry: "DE",
    },
  };
}

export function faqSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
