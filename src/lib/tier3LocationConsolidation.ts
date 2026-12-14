/** Tier 3 city pages consolidated to state hubs (or LA parent cities). */

export type Tier3Redirect = {
  slug: string;
  destination: string;
};

export const TIER3_LOCATION_REDIRECTS: Tier3Redirect[] = [
  { slug: "deer-park-tx", destination: "/locations/texas" },
  { slug: "laporte-tx", destination: "/locations/texas" },
  { slug: "nederland-tx", destination: "/locations/texas" },
  { slug: "orange-tx", destination: "/locations/texas" },
  { slug: "pasadena-tx", destination: "/locations/texas" },
  { slug: "port-arthur-tx", destination: "/locations/texas" },
  { slug: "red-oak-tx", destination: "/locations/texas" },
  { slug: "temple-tx", destination: "/locations/texas" },
  { slug: "texas-city-tx", destination: "/locations/texas" },
  { slug: "columbus-ms", destination: "/locations/mississippi" },
  { slug: "hattiesburg-ms", destination: "/locations/mississippi" },
  { slug: "ocean-springs-ms", destination: "/locations/mississippi" },
  { slug: "pascagoula-ms", destination: "/locations/mississippi" },
  { slug: "daphne-al", destination: "/locations/alabama" },
  { slug: "huntsville-al", destination: "/locations/alabama" },
  { slug: "panama-city-fl", destination: "/locations/florida" },
  { slug: "caddo-la", destination: "/locations/shreveport-la" },
  { slug: "holly-ridge-la", destination: "/locations/monroe-la" },
];

export const TIER3_REDIRECTED_SLUGS = new Set(
  TIER3_LOCATION_REDIRECTS.map((row) => row.slug),
);

export const STATE_HUB_SLUGS = ["texas", "mississippi", "alabama", "florida"] as const;

export type StateHubSlug = (typeof STATE_HUB_SLUGS)[number];

export function tier3RedirectDestination(slug: string): string | undefined {
  return TIER3_LOCATION_REDIRECTS.find((row) => row.slug === slug)?.destination;
}