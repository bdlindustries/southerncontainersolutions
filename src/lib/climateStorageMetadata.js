import { DEFAULT_OG_IMAGE } from "@/lib/defaultSocialMetadata";
import { pageOpenGraph as pageOg } from "@/lib/pageOpenGraph";
import { pickFortyClimateOgImage } from "@/lib/climateStorageProducts";
import { PHONE_DISPLAY } from "@/lib/phone";

const PATH = "/climate-controlled-storage-containers";

export const CLIMATE_STORAGE_PAGE_TITLE =
  "Climate-Controlled Storage Containers for Sale | 20' & 40'";

export const CLIMATE_STORAGE_META_DESCRIPTION =
  `20' and 40' climate-controlled storage containers built in Covington, LA: 2-inch spray foam, LG mini-split, LED light and panel. Published prices. ${PHONE_DISPLAY}`;

export function buildClimateStoragePageMetadata(products) {
  const remoteOg = pickFortyClimateOgImage(products);
  const ogImages = remoteOg
    ? [{ url: remoteOg, width: 1200, height: 630, alt: "40 foot climate storage container" }]
    : undefined;

  return {
    title: CLIMATE_STORAGE_PAGE_TITLE,
    description: CLIMATE_STORAGE_META_DESCRIPTION,
    alternates: {
      canonical: PATH,
    },
    openGraph: pageOg(PATH, {
      title: CLIMATE_STORAGE_PAGE_TITLE,
      description: CLIMATE_STORAGE_META_DESCRIPTION,
      ...(ogImages ? { images: ogImages } : {}),
    }),
    twitter: {
      card: ogImages ? "summary_large_image" : "summary",
      title: CLIMATE_STORAGE_PAGE_TITLE,
      description: CLIMATE_STORAGE_META_DESCRIPTION,
      ...(ogImages
        ? { images: ogImages.map((i) => i.url) }
        : { images: [DEFAULT_OG_IMAGE.url] }),
    },
  };
}