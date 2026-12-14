import { normalizeLocationSlug } from "@/lib/locationSlugs";
import {
  CAMERON_DELIVERY_PHOTOS,
  HOUMA_DELIVERY_PHOTOS,
  LOCATION_BUILD_PHOTOS,
  type LocationPhoto,
} from "@/lib/locationPhotos";

export type LocationGallerySection = {
  heading: string;
  photos: LocationPhoto[];
};

function hashSlug(slug: string): number {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) {
    h = (h * 31 + slug.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pickBuildPhotos(slug: string, count = 3): LocationPhoto[] {
  const pool = LOCATION_BUILD_PHOTOS;
  if (!pool.length) return [];
  const start = hashSlug(slug) % pool.length;
  const out: LocationPhoto[] = [];
  for (let i = 0; i < Math.min(count, pool.length); i += 1) {
    out.push(pool[(start + i) % pool.length]);
  }
  return out;
}

export function resolveLocationGallery(rawSlug: string): LocationGallerySection {
  const slug = normalizeLocationSlug(rawSlug);

  if (slug === "houma-la") {
    return {
      heading: "Our Delivery in Houma, LA",
      photos: HOUMA_DELIVERY_PHOTOS,
    };
  }

  if (slug === "cameron-la") {
    return {
      heading: "Our Delivery in Cameron, LA",
      photos: CAMERON_DELIVERY_PHOTOS,
    };
  }

  return {
    heading: "Recent SCS Builds",
    photos: pickBuildPhotos(slug, 3),
  };
}

/** Report table: slug → heading + src list */
export function describeGalleryForSlug(rawSlug: string): {
  slug: string;
  heading: string;
  sources: string[];
} {
  const slug = normalizeLocationSlug(rawSlug);
  const { heading, photos } = resolveLocationGallery(slug);
  return {
    slug,
    heading,
    sources: photos.map((p) => p.src),
  };
}