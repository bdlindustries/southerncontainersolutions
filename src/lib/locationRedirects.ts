import { TIER3_LOCATION_REDIRECTS } from "./tier3LocationConsolidation";

export type NextRedirect = {
  source: string;
  destination: string;
  permanent: true;
};

/** Permanent redirects for retired Tier 3 city URLs (single hop, no chains). */
export function buildTier3LocationRedirects(): NextRedirect[] {
  const rows: NextRedirect[] = [];

  for (const { slug, destination } of TIER3_LOCATION_REDIRECTS) {
    const paths = [
      `/locations/${slug}`,
      `/locations/${slug}.html`,
      `/service-areas/${slug}`,
      `/service-areas/${slug}.html`,
      `/${slug}`,
    ];
    for (const source of paths) {
      rows.push({ source, destination, permanent: true });
    }
  }

  return rows;
}

export function printTier3RedirectList(): string[] {
  return TIER3_LOCATION_REDIRECTS.map(
    (row) => `/locations/${row.slug} → ${row.destination}`,
  );
}