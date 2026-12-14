import { getProductPathSlug } from "@/lib/data";
import { absoluteUrl } from "@/lib/siteUrl";

export function buildShopPageJsonLdGraph(products) {
  const itemList = {
    "@type": "ItemList",
    itemListElement: (products || []).map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.title,
      url: absoluteUrl(`/shop/${getProductPathSlug(product)}`),
    })),
  };

  const breadcrumb = {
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
        name: "Shop",
        item: absoluteUrl("/shop"),
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [breadcrumb, itemList],
  };
}