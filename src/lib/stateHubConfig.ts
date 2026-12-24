import { LOCATION_REGIONS } from "@/lib/locationRegions";
import { normalizeLocationSlug } from "@/lib/locationSlugs";
import { resolveLocationArea } from "@/lib/locationSlugs";
import {
  STATE_HUB_SLUGS,
  TIER3_LOCATION_REDIRECTS,
  TIER3_REDIRECTED_SLUGS,
  type StateHubSlug,
} from "@/lib/tier3LocationConsolidation";
import { PHONE_DISPLAY } from "@/lib/phone";

const HUB_STATE: Record<StateHubSlug, { state: string; stateName: string }> = {
  texas: { state: "TX", stateName: "Texas" },
  mississippi: { state: "MS", stateName: "Mississippi" },
  alabama: { state: "AL", stateName: "Alabama" },
  florida: { state: "FL", stateName: "Florida" },
};

export function getStateHubMeta(slug: StateHubSlug) {
  return HUB_STATE[slug];
}

export function isStateHubSlug(slug: string): slug is StateHubSlug {
  return (STATE_HUB_SLUGS as readonly string[]).includes(slug);
}

function formatRedirectedCityName(slug: string): string {
  const area = resolveLocationArea(slug);
  if (area) return area.city;
  const part = slug.replace(/-[a-z]{2}$/, "").split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1));
  if (part[0] === "St") return `St. ${part[1] ?? ""}`.trim();
  return part.join(" ");
}

export function getRedirectedCityNamesForHub(hub: StateHubSlug): string[] {
  return TIER3_LOCATION_REDIRECTS.filter((row) => row.destination === `/locations/${hub}`)
    .map((row) => formatRedirectedCityName(row.slug))
    .sort((a, b) => a.localeCompare(b, "en"));
}

export function getActiveCityAreasForState(stateCode: string) {
  const slugs = new Set<string>();
  for (const region of LOCATION_REGIONS) {
    if (region.state !== stateCode) continue;
    for (const section of region.sections) {
      for (const slug of section.slugs) {
        const normalized = normalizeLocationSlug(slug);
        if (!TIER3_REDIRECTED_SLUGS.has(normalized)) {
          slugs.add(normalized);
        }
      }
    }
  }

  return [...slugs]
    .map((slug) => resolveLocationArea(slug))
    .filter((area): area is NonNullable<typeof area> => Boolean(area))
    .sort((a, b) => a.city.localeCompare(b.city, "en"));
}

export const STATE_HUB_RENTAL_LINE =
  `Long-term rentals are available through our partner Big Rentals. Delivery is quoted by distance. Call ${PHONE_DISPLAY} for a quote.`;