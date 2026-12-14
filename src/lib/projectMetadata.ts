import { pageOpenGraph } from "@/lib/pageOpenGraph";
import type { ProjectCatalogEntry } from "@/lib/projectsCatalog";

const BRAND = "Southern Container Solutions";
const BRAND_SHORT = "Southern Container";

function truncateMeta(text: string, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trim()}.`;
}

export function buildProjectPageTitle(project: ProjectCatalogEntry): string {
  const full = `${project.h1} | ${BRAND}`;
  if (full.length <= 60) return full;

  const medium = `${project.h1} | ${BRAND_SHORT}`;
  if (medium.length <= 60) return medium;

  const maxH1Len = 60 - ` | ${BRAND_SHORT}`.length;
  const shortH1 =
    project.h1.length > maxH1Len
      ? `${project.h1.slice(0, Math.max(20, maxH1Len - 1)).trim()}…`
      : project.h1;
  const tight = `${shortH1} | ${BRAND_SHORT}`;
  return tight.length <= 60 ? tight : `${BRAND_SHORT} project delivery`;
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
    "Louisiana container office and climate storage deliveries—Plaquemines LNG and CP2 LNG included—with tilt-bed placement. Built in Covington. (985) 251-2316.";

  return {
    title,
    description: truncateMeta(description),
    alternates: { canonical: path },
    openGraph: pageOpenGraph(path, { title, description }),
  };
}