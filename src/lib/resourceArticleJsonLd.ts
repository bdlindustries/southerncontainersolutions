import type { ResourceBuyerGuideEntry } from "@/lib/resourceBuyerGuideCatalog";
import { resourceArticleDateModified } from "@/lib/resourceArticleLastMod";
import { absoluteUrl, SITE_URL } from "@/lib/siteUrl";

export function buildResourceArticleBreadcrumbJsonLd(article: ResourceBuyerGuideEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resources",
        item: absoluteUrl("/resources"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.h1,
        item: absoluteUrl(`/resources/${article.slug}`),
      },
    ],
  };
}

export function buildResourceArticleJsonLd(
  article: ResourceBuyerGuideEntry,
  imagePaths: string[],
) {
  const iso = resourceArticleDateModified(article.slug);
  const images = imagePaths.map((src) => absoluteUrl(src));

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.h1,
    image: images.length ? images : [absoluteUrl(article.fallbackImagePath)],
    datePublished: iso,
    dateModified: iso,
    author: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
    publisher: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
    mainEntityOfPage: absoluteUrl(`/resources/${article.slug}`),
  };
}