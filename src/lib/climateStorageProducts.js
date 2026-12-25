import { SEED_INVENTORY, listingImageUrls } from "@/lib/data";
import { CLIMATE_STORAGE_CATEGORY, CONTAINER_OFFICE_CATEGORY } from "@/lib/listingCategory";

export const CLIMATE_STORAGE_PRODUCT_IDS = [
  "scs-20-climate-storage",
  "scs-40-climate-storage",
  "T9zMYdawbuAyL4Lh9Mq1",
  "C2k0uxNu5N8fNWRdGaTC",
];

const CLIMATE_SLUGS = new Set(["scs-20-climate-storage", "scs-40-climate-storage"]);

export function isClimateStorageProduct(product) {
  if (!product) return false;
  if (product.category === CONTAINER_OFFICE_CATEGORY) return false;
  if (product.category === CLIMATE_STORAGE_CATEGORY) return true;
  if (CLIMATE_STORAGE_PRODUCT_IDS.includes(product.id)) return true;
  const slug = typeof product.slug === "string" ? product.slug.trim() : "";
  return CLIMATE_SLUGS.has(slug) || /climate/i.test(product.title || "");
}

export function sortClimateStorageProducts(products) {
  const order = ["scs-20-climate-storage", "T9zMYdawbuAyL4Lh9Mq1", "scs-40-climate-storage", "C2k0uxNu5N8fNWRdGaTC"];
  return (products || [])
    .filter(isClimateStorageProduct)
    .sort((a, b) => {
      const ai = order.indexOf(a.id);
      const bi = order.indexOf(b.id);
      return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
    })
    .slice(0, 2);
}

export function climateStorageForPage(inventory) {
  const fromLive = sortClimateStorageProducts(inventory);
  if (fromLive.length >= 2) return fromLive;
  return sortClimateStorageProducts(SEED_INVENTORY);
}

export function pickFortyClimateOgImage(products) {
  const forty = products?.find(
    (p) => p.id === "scs-40-climate-storage" || p.id === "C2k0uxNu5N8fNWRdGaTC",
  );
  const urls = forty ? listingImageUrls(forty) : [];
  const src = urls[0];
  if (!src || !/^https?:\/\//i.test(src)) return null;
  return src;
}

export function getClimateProductByRole(products, role) {
  if (role === "20") {
    return products.find(
      (p) => p.id === "scs-20-climate-storage" || p.id === "T9zMYdawbuAyL4Lh9Mq1",
    );
  }
  return products.find(
    (p) => p.id === "scs-40-climate-storage" || p.id === "C2k0uxNu5N8fNWRdGaTC",
  );
}