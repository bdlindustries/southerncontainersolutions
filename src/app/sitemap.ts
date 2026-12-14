import type { MetadataRoute } from "next";
import { getLiveInventory } from "@/lib/firebase";
import { getProductPathSlug } from "@/lib/data";
import {
  getAllLocationSlugs,
  getStateHubSlugs,
  normalizeLocationSlug,
} from "@/lib/locationSlugs";
import { PROJECT_SLUGS } from "@/lib/projectsCatalog";
import { RESOURCE_ARTICLE_SLUGS, absoluteUrl } from "@/lib/siteUrl";
import {
  lastModForPath,
  LOCATION_HUB_LAST_MOD,
} from "@/lib/sitemapLastMod";

const CORE_PATHS = [
  "/",
  "/container-offices",
  "/climate-controlled-storage-containers",
  "/shop",
  "/rentals",
  "/custom-builds",
  "/delivery",
  "/contact",
  "/faq",
  "/gallery",
  "/privacy",
  "/terms",
  "/about",
  "/resources",
  "/locations",
  "/projects",
] as const;

function entry(
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "weekly",
  lastModified?: Date
): MetadataRoute.Sitemap[number] {
  return {
    url: absoluteUrl(path),
    lastModified: lastModified ?? lastModForPath(path),
    changeFrequency,
    priority,
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const inventory = await getLiveInventory();
  const productBuildTime = new Date();

  const productEntries: MetadataRoute.Sitemap = inventory.map((product) =>
    entry(`/shop/${getProductPathSlug(product)}`, 0.9, "daily", productBuildTime)
  );

  const projectEntries: MetadataRoute.Sitemap = PROJECT_SLUGS.map((slug) =>
    entry(
      `/projects/${slug}`,
      0.75,
      "monthly",
      new Date(`${LOCATION_HUB_LAST_MOD}T00:00:00.000Z`),
    ),
  );

  const hubEntries: MetadataRoute.Sitemap = getStateHubSlugs().map((hub) =>
    entry(
      `/locations/${hub}`,
      0.85,
      "monthly",
      new Date(`${LOCATION_HUB_LAST_MOD}T00:00:00.000Z`),
    ),
  );

  const locationEntries: MetadataRoute.Sitemap = getAllLocationSlugs().map(
    (slug) => {
      const canonicalSlug = normalizeLocationSlug(slug);
      return entry(
        `/locations/${canonicalSlug}`,
        0.8,
        "monthly",
        new Date(`${LOCATION_HUB_LAST_MOD}T00:00:00.000Z`)
      );
    }
  );

  const resourceEntries: MetadataRoute.Sitemap = RESOURCE_ARTICLE_SLUGS.map(
    (slug) => entry(`/resources/${slug}`, 0.7, "monthly")
  );

  return [
    ...CORE_PATHS.map((path) => {
      const freq =
        path === "/shop" ||
          path === "/container-offices" ||
          path === "/climate-controlled-storage-containers"
          ? "daily"
          : path === "/" || path === "/custom-builds"
              ? "weekly"
              : path === "/delivery" || path === "/about"
                ? "monthly"
                : "weekly";
      const priority =
        path === "/shop" ||
        path === "/container-offices" ||
        path === "/climate-controlled-storage-containers" ||
        path === "/custom-builds"
          ? 1.0
          : path === "/"
            ? 0.9
            : 0.6;
      return entry(path, priority, freq);
    }),
    ...productEntries,
    ...hubEntries,
    ...projectEntries,
    ...locationEntries,
    ...resourceEntries,
  ];
}
