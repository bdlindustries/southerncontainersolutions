import type { ServiceArea } from "@/lib/data/serviceAreas";
import { normalizeLocationSlug } from "@/lib/locationSlugs";
import { absoluteUrl, SITE_URL } from "@/lib/siteUrl";
import type { ServiceAreaFaq } from "@/lib/serviceAreaDefaults";
import { buildFaqPageJsonLd } from "@/lib/faqJsonLd";

const STATE_NAMES: Record<string, string> = {
  LA: "Louisiana",
  TX: "Texas",
  MS: "Mississippi",
  AL: "Alabama",
  FL: "Florida",
};

export function buildLocationServiceJsonLd(area: ServiceArea) {
  const slug = normalizeLocationSlug(area.slug);
  const stateName = STATE_NAMES[area.state] ?? area.state;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Container offices in ${area.city}, ${area.state}`,
    serviceType: "Container office sales and delivery",
    provider: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
    areaServed: {
      "@type": "City",
      name: area.city,
      containedInPlace: {
        "@type": "State",
        name: stateName,
      },
    },
    url: absoluteUrl(`/locations/${slug}`),
  };
}

export function buildLocationFaqJsonLd(faqs: ServiceAreaFaq[]) {
  return buildFaqPageJsonLd(faqs);
}