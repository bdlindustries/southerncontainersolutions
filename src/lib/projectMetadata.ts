import { pageOpenGraph } from "@/lib/pageOpenGraph";
import type { ProjectCatalogEntry } from "@/lib/projectsCatalog";
import { PHONE_DISPLAY } from "@/lib/phone";

const BRAND_SHORT = "SCS";

function truncateMeta(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trim()}.`;
}

export function buildProjectPageTitle(project: ProjectCatalogEntry): string {
  return `${project.metaTitle ?? project.h1} | ${BRAND_SHORT}`;
}

export function buildProjectPageMetadata(project: ProjectCatalogEntry) {
  const path = `/projects/${project.slug}`;
  const title = buildProjectPageTitle(project);
  const description = truncateMeta(project.metaDescription);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: pageOpenGraph(path, { title, description }),
    twitter: { card: "summary_large_image" as const, title, description },
  };
}

export function buildProjectsIndexMetadata() {
  const path = "/projects";
  const title = "Container Office Projects & Deliveries | Southern Container";
  const description =
    `Louisiana container office and climate storage deliveries—Plaquemines LNG and CP2 LNG included—with tilt-bed placement. Built in Covington. ${PHONE_DISPLAY}.`;

  return {
    title,
    description: truncateMeta(description),
    alternates: { canonical: path },
    openGraph: pageOpenGraph(path, { title, description }),
  };
}