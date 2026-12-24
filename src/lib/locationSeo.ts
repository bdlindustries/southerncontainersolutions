import { LOCATION_REGIONS } from "@/lib/locationRegions";
import { normalizeLocationSlug } from "@/lib/locationSlugs";
import type { ServiceArea } from "@/lib/data/serviceAreas";
import { absoluteUrl, SITE_URL } from "@/lib/siteUrl";
import { buildClimateSpecs } from "@/lib/serviceAreaClimate";
import { PRIORITY_LOCATION_CONTENT } from "@/lib/data/priorityLocationContent";
import {
  TIER1_LOCATION_CONTENT,
  TIER1_LOCATION_SLUGS,
} from "@/lib/data/tier1LocationContent";
import { formatCatalogUsd, getMinOfficePrice } from "@/lib/officeProducts";
import { PHONE_DISPLAY } from "@/lib/phone";

export function buildLocationPageTitle(city: string, state: string): string {
  const long = `Shipping Container Offices in ${city}, ${state} | Southern Container Solutions`;
  if (long.length <= 60) return long;

  const medium = `Container Offices in ${city}, ${state} | Southern Container`;
  if (medium.length <= 60) return medium;

  return `Container Offices ${city}, ${state} | SCS`;
}

export function buildLocationBreadcrumbJsonLd(area: ServiceArea) {
  const slug = normalizeLocationSlug(area.slug);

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
        name: "Locations",
        item: absoluteUrl("/locations"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `${area.city}, ${area.state}`,
        item: absoluteUrl(`/locations/${slug}`),
      },
    ],
  };
}

/** Manual neighbors when a section has too few cities in the same bucket. */
const NEARBY_LOCATION_OVERRIDES: Record<string, string[]> = {
  "mobile-al": ["theodore-al", "gulfport-ms", "pensacola-fl", "biloxi-ms"],
};

export function getNearbyLocationSlugs(area: ServiceArea | string, limit = 4): string[] {
  const normalized =
    typeof area === "string" ? normalizeLocationSlug(area) : normalizeLocationSlug(area.slug);

  if (typeof area !== "string" && area.nearbySlugs?.length) {
    return area.nearbySlugs.map((s) => normalizeLocationSlug(s));
  }

  const override = NEARBY_LOCATION_OVERRIDES[normalized];
  if (override?.length) {
    return override.slice(0, limit).map((s) => normalizeLocationSlug(s));
  }

  for (const region of LOCATION_REGIONS) {
    for (const section of region.sections) {
      const slugs = section.slugs.map((s) => normalizeLocationSlug(s));
      const index = slugs.indexOf(normalized);
      if (index === -1) continue;

      const neighbors: string[] = [];
      for (let offset = 1; neighbors.length < limit && (index - offset >= 0 || index + offset < slugs.length); offset += 1) {
        if (index - offset >= 0) {
          const left = slugs[index - offset];
          if (left !== normalized) neighbors.push(left);
        }
        if (neighbors.length >= limit) break;
        if (index + offset < slugs.length) {
          const right = slugs[index + offset];
          if (right !== normalized) neighbors.push(right);
        }
      }

      return neighbors.slice(0, limit);
    }
  }

  return [];
}

function buildDefaultUniqueIntro(area: ServiceArea): string {
  return `Southern Container Solutions delivers finished shipping container offices to ${area.city}, ${area.state} jobsites. Each unit is a ground-level, climate-controlled steel workspace built for commercial construction and industrial field operations—not a bare shipping box.`;
}

const FAR_FROM_COVINGTON_RENTAL_STATES = new Set(["TX", "MS", "AL", "FL"]);

export function buildFarShopRentalsParagraph(city: string, state: string): string {
  return `Browse shipping container offices for sale on our shop page. Long-term container office rentals are available through our partner Big Rentals with transportation quoted by distance from our Covington yard—call ${PHONE_DISPLAY} for a delivery quote to ${city}, ${state}.`;
}

function buildDefaultShopRentalsParagraph(area: ServiceArea): string {
  if (FAR_FROM_COVINGTON_RENTAL_STATES.has(area.state)) {
    return buildFarShopRentalsParagraph(area.city, area.state);
  }
  return `Ready to buy? Browse published pricing on shipping container offices in our shop. For shorter jobs closer to Covington, explore container office rentals on our rentals page or call ${PHONE_DISPLAY}.`;
}

const TIER1_SLUG_SET = new Set<string>(TIER1_LOCATION_SLUGS);


function truncateMetaDescription(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 120 ? cut.slice(0, lastSpace) : cut).trim()}.`;
}

export function buildDefaultLocationMetaDescription(
  city: string,
  state: string,
  minOfficePrice: number | null,
): string {
  const priceLabel =
    minOfficePrice != null ? formatCatalogUsd(minOfficePrice) : null;
  const pricePhrase = priceLabel
    ? `published from ${priceLabel}`
    : "published shop pricing";
  return truncateMetaDescription(
    `Finished container offices for ${city}, ${state}—${pricePhrase}, built in Covington, LA. Ground-level steel jobsite offices. ${PHONE_DISPLAY}.`,
  );
}

export function getLocationPageMetadata(
  area: ServiceArea,
  inventory?: unknown[],
): {
  title: string;
  description: string;
} {
  if (area.locationPageTitle && area.locationMetaDescription) {
    return {
      title: area.locationPageTitle,
      description: area.locationMetaDescription,
    };
  }
  const minPrice =
    inventory != null ? getMinOfficePrice(inventory) : getMinOfficePrice([]);
  return {
    title: buildLocationPageTitle(area.city, area.state),
    description: buildDefaultLocationMetaDescription(area.city, area.state, minPrice),
  };
}

function applyTier1LocationContent(area: ServiceArea): ServiceArea {
  const tier1 = TIER1_LOCATION_CONTENT[area.slug as keyof typeof TIER1_LOCATION_CONTENT];
  if (!tier1) return area;

  return {
    ...area,
    locationPageTitle: tier1.locationPageTitle,
    locationMetaDescription: tier1.locationMetaDescription,
    heroHeadline: tier1.heroHeadline,
    heroSub: tier1.heroSub,
    localUniqueIntro: tier1.localUniqueIntro,
    uniqueIntroMode: tier1.uniqueIntroMode,
    sectionHeadings: tier1.sectionHeadings,
    localIndustryFocus: tier1.localIndustryFocus,
    localDeliveryLogistics: tier1.localDeliveryLogistics,
    localClimateSpecs:
      tier1.localClimateSpecs ??
      (tier1.hideClimateSection
        ? undefined
        : buildClimateSpecs(area.city, area.state, area.slug)),
    hideClimateSection: tier1.hideClimateSection,
    localShopRentalsParagraph: tier1.localShopRentalsParagraph,
    buyRentSectionHeading: tier1.buyRentSectionHeading,
    permitsParagraph: tier1.permitsParagraph,
    showRecentProjectsLink: tier1.showRecentProjectsLink,
    nearbySlugs: tier1.nearbySlugs,
    faqs: tier1.faqs,
    industryLinks: tier1.industryLinks,
    deliveryLinks: tier1.deliveryLinks,
  };
}

export function enhanceServiceAreaForLocationPage(area: ServiceArea): ServiceArea {
  if (TIER1_SLUG_SET.has(area.slug)) {
    const withClimate = {
      ...area,
      localClimateSpecs: area.localClimateSpecs ?? buildClimateSpecs(area.city, area.state, area.slug),
    };
    return applyTier1LocationContent(withClimate);
  }

  const patch = PRIORITY_LOCATION_CONTENT[area.slug];
  let next: ServiceArea = {
    ...area,
    localClimateSpecs: buildClimateSpecs(area.city, area.state, area.slug),
    localUniqueIntro:
      patch?.localUniqueIntro ?? area.localUniqueIntro ?? buildDefaultUniqueIntro(area),
    localShopRentalsParagraph:
      patch?.localShopRentalsParagraph ??
      area.localShopRentalsParagraph ??
      buildDefaultShopRentalsParagraph(area),
  };

  if (patch?.heroHeadline) next.heroHeadline = patch.heroHeadline;
  if (patch?.heroSub) next.heroSub = patch.heroSub;
  if (patch?.appendIndustry) {
    next.localIndustryFocus = `${next.localIndustryFocus}\n\n${patch.appendIndustry}`;
  }
  if (patch?.appendDelivery) {
    next.localDeliveryLogistics = `${next.localDeliveryLogistics}\n\n${patch.appendDelivery}`;
  }
  if (patch?.extraFaqs?.length) {
    next.faqs = [...next.faqs, ...patch.extraFaqs];
  }

  if (FAR_FROM_COVINGTON_RENTAL_STATES.has(next.state)) {
    next.localShopRentalsParagraph = buildFarShopRentalsParagraph(next.city, next.state);
  }

  return next;
}

export function countLocationPageWords(area: ServiceArea): number {
  const text = [
    area.heroSub,
    area.localUniqueIntro,
    area.localIndustryFocus,
    area.localDeliveryLogistics,
    area.localClimateSpecs,
    area.localShopRentalsParagraph,
    area.localHighways,
    ...area.faqs.flatMap((f) => [f.question, f.answer]),
  ]
    .filter(Boolean)
    .join(" ");

  return text.split(/\s+/).filter(Boolean).length;
}
