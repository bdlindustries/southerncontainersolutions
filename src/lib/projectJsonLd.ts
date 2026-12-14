import type { GalleryImage } from "@/lib/galleryImages";
import type { ProjectCatalogEntry } from "@/lib/projectsCatalog";
import { absoluteUrl, SITE_URL } from "@/lib/siteUrl";

/** ISO timestamps from git history when these pages first shipped. */
const PROJECT_ARTICLE_ISO = "2026-12-14T18:00:00.000Z";

export function buildProjectBreadcrumbJsonLd(project: ProjectCatalogEntry) {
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
        name: "Projects",
        item: absoluteUrl("/projects"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.h1,
        item: absoluteUrl(`/projects/${project.slug}`),
      },
    ],
  };
}

export function buildProjectArticleJsonLd(
  project: ProjectCatalogEntry,
  images: GalleryImage[],
) {
  const imageUrls = images.map((img) => absoluteUrl(img.src));

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: project.h1,
    image: imageUrls,
    datePublished: PROJECT_ARTICLE_ISO,
    dateModified: PROJECT_ARTICLE_ISO,
    author: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
    publisher: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
    mainEntityOfPage: absoluteUrl(`/projects/${project.slug}`),
  };
}

export function buildProjectsIndexBreadcrumbJsonLd() {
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
        name: "Projects",
        item: absoluteUrl("/projects"),
      },
    ],
  };
}

export function buildProjectsIndexItemListJsonLd(projects: ProjectCatalogEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.h1,
      url: absoluteUrl(`/projects/${project.slug}`),
    })),
  };
}