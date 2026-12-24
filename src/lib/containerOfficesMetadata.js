import { DEFAULT_OG_IMAGE } from "@/lib/defaultSocialMetadata";
import { pageOpenGraph as pageOg } from "@/lib/pageOpenGraph";
import {
  formatCatalogUsd,
  getMinOfficePrice,
  pickFortyOfficeOgImage,
} from "@/lib/officeProducts";
import { PHONE_DISPLAY } from "@/lib/phone";

const CANONICAL_PATH = "/container-offices";

const BASE_DESCRIPTION =
  `Finished 20' and 40' container offices built in Covington, LA. Spray-foam insulated, LG mini-split, PVC interior. Published prices. Call ${PHONE_DISPLAY}.`;

export function buildContainerOfficesTitle(minPrice) {
  const withPrice =
    minPrice != null
      ? `Shipping Container Offices for Sale | From ${formatCatalogUsd(minPrice)} + freight`
      : null;
  if (withPrice && withPrice.length <= 60) return withPrice;
  return "Shipping Container Offices for Sale | Built in Louisiana";
}

export function buildContainerOfficesMetadata(products) {
  const minPrice = getMinOfficePrice(products);
  const title = buildContainerOfficesTitle(minPrice);
  const remoteOg = pickFortyOfficeOgImage(products);
  const ogImages = remoteOg
    ? [{ url: remoteOg, width: 1200, height: 630, alt: "40 foot container office" }]
    : undefined;

  return {
    title,
    description: BASE_DESCRIPTION,
    alternates: {
      canonical: CANONICAL_PATH,
    },
    openGraph: pageOg(CANONICAL_PATH, {
      title,
      description: BASE_DESCRIPTION,
      ...(ogImages ? { images: ogImages } : {}),
    }),
    twitter: {
      card: ogImages ? "summary_large_image" : "summary",
      title,
      description: BASE_DESCRIPTION,
      ...(ogImages
        ? { images: ogImages.map((i) => i.url) }
        : { images: [DEFAULT_OG_IMAGE.url] }),
    },
  };
}

export function buildHomeMetadataTitle(minPrice) {
  const withPrice =
    minPrice != null
      ? `Container Offices for Sale in Louisiana | From ${formatCatalogUsd(minPrice)}`
      : null;
  if (withPrice && withPrice.length <= 60) return withPrice;
  const fallback = "Shipping Container Offices for Sale in Louisiana | SCS";
  return fallback.length <= 60
    ? fallback
    : "Container Offices for Sale in Louisiana | SCS";
}

export const HOME_META_DESCRIPTION =
  `Finished container offices built in Covington, LA—spray foam, LG mini-split, PVC interior. Published prices, delivered across the continental US. ${PHONE_DISPLAY}.`;