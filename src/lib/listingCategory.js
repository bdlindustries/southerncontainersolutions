export const CONTAINER_OFFICE_CATEGORY = "Container Office";
export const CLIMATE_STORAGE_CATEGORY = "Climate Storage";
export const LISTING_CATEGORIES = [CONTAINER_OFFICE_CATEGORY, CLIMATE_STORAGE_CATEGORY];

const LEGACY_CLIMATE_IDS = new Set([
  "scs-20-climate-storage",
  "scs-40-climate-storage",
  "T9zMYdawbuAyL4Lh9Mq1",
  "C2k0uxNu5N8fNWRdGaTC",
]);

/** Category saved in /admin, or a best guess from id/slug/title for listings saved before the field existed. */
export function listingCategory(product) {
  const saved = typeof product?.category === "string" ? product.category.trim() : "";
  if (LISTING_CATEGORIES.includes(saved)) return saved;
  if (!product) return CONTAINER_OFFICE_CATEGORY;
  const slug = typeof product.slug === "string" ? product.slug.trim() : "";
  if (LEGACY_CLIMATE_IDS.has(product.id) || LEGACY_CLIMATE_IDS.has(slug) || /climate/i.test(product.title || "")) {
    return CLIMATE_STORAGE_CATEGORY;
  }
  return CONTAINER_OFFICE_CATEGORY;
}
