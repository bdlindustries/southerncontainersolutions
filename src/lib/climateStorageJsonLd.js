import { buildFaqPageJsonLd } from "@/lib/faqJsonLd";
import { getProductPathSlug } from "@/lib/data";
import { absoluteUrl } from "@/lib/siteUrl";

export function buildClimateStorageBreadcrumbJsonLd() {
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
        name: "Climate-Controlled Storage Containers",
        item: absoluteUrl("/climate-controlled-storage-containers"),
      },
    ],
  };
}

export function buildClimateStorageItemListJsonLd(products) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title,
      url: absoluteUrl(`/shop/${getProductPathSlug(product)}`),
    })),
  };
}

export function buildClimateStorageFaqJsonLd(faqs) {
  return buildFaqPageJsonLd(faqs);
}