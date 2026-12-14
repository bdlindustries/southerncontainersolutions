import { buildFaqPageJsonLd } from "@/lib/faqJsonLd";
import { getProductPathSlug } from "@/lib/data";
import { absoluteUrl } from "@/lib/siteUrl";

export function buildContainerOfficesBreadcrumbJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Container Offices",
        item: absoluteUrl("/container-offices"),
      },
    ],
  };
}

export function buildContainerOfficesItemListJsonLd(officeProducts) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: officeProducts.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title,
      url: absoluteUrl(`/shop/${getProductPathSlug(product)}`),
    })),
  };
}

export function buildContainerOfficesFaqJsonLd(faqs) {
  return buildFaqPageJsonLd(faqs);
}