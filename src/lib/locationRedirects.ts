import { TIER3_LOCATION_REDIRECTS } from "./tier3LocationConsolidation";

/** Permanent redirects for retired Tier 3 city URLs (no chains). */
export function buildTier3LocationRedirects() {
  const rows: { source: string; destination: string; permanent: true }[] = [];

  for (const { slug, destination } of TIER3_LOCATION_REDIRECTS) {
    rows.push({
      source: `/locations/${slug}`,
      destination,
      permanent: true,
    });
    rows.push({
      source: `/service-areas/${slug}`,
      destination,
      permanent: true,
    });
  }

  return rows;
}

export function printTier3RedirectList(): string[] {
  return TIER3_LOCATION_REDIRECTS.map(
    (row) => `/locations/${row.slug} → ${row.destination}`,
  );
}