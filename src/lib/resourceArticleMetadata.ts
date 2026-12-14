import { pageOpenGraph } from "@/lib/pageOpenGraph";
import type { ResourceBuyerGuideEntry } from "@/lib/resourceBuyerGuideCatalog";

export function buildResourceArticleMetadata(article: ResourceBuyerGuideEntry) {
  const path = `/resources/${article.slug}`;

  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: path,
    },
    openGraph: pageOpenGraph(path, {
      title: article.title,
      description: article.description,
    }),
  };
}