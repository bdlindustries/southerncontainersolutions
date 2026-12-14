import { SEED_INVENTORY, listingImageUrls } from "@/lib/data";

/** Finished office catalog IDs (excludes climate storage only). */
export const OFFICE_PRODUCT_IDS = [
  "scs-20-office",
  "scs-40-office",
  "scs-40-combo",
];

export function isOfficeCatalogProduct(product) {
  if (!product?.id) return false;
  return OFFICE_PRODUCT_IDS.includes(product.id);
}

export function sortOfficeCatalogProducts(products) {
  const list = (products || []).filter(isOfficeCatalogProduct);
  return list.sort(
    (a, b) =>
      OFFICE_PRODUCT_IDS.indexOf(a.id) - OFFICE_PRODUCT_IDS.indexOf(b.id),
  );
}

export function getOfficeProductById(products, id) {
  return (products || []).find((p) => p.id === id) ?? null;
}

export function formatCatalogUsd(price) {
  const n = typeof price === "number" ? price : Number(price);
  if (!Number.isFinite(n)) return null;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function getMinOfficePrice(products) {
  const offices = sortOfficeCatalogProducts(products);
  const prices = offices
    .map((p) => (typeof p.price === "number" ? p.price : Number(p.price)))
    .filter((n) => Number.isFinite(n));
  return prices.length ? Math.min(...prices) : null;
}

export function officeProductsForPage(inventory) {
  const merged =
    inventory?.length > 0
      ? sortOfficeCatalogProducts(inventory)
      : sortOfficeCatalogProducts(SEED_INVENTORY);
  return merged;
}

export function pickFortyOfficeOgImage(products) {
  const forty =
    getOfficeProductById(products, "scs-40-office") ||
    products?.find((p) => String(p.title || "").includes("40") && String(p.title || "").includes("Office"));
  const urls = forty ? listingImageUrls(forty) : [];
  const src = urls[0];
  if (!src || !/^https?:\/\//i.test(src)) return null;
  return src;
}