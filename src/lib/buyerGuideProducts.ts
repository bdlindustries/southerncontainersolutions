import { SEED_INVENTORY, getProductPathSlug, listingImageUrls } from "@/lib/data";
import {
  formatCatalogUsd,
  getOfficeProductById,
  officeProductsForPage,
} from "@/lib/officeProducts";

const COST_GUIDE_PRODUCT_IDS = [
  "scs-20-office",
  "scs-40-office",
  "scs-40-combo",
  "scs-20-climate-storage",
  "scs-40-climate-storage",
] as const;

function productFromInventory(inventory: unknown[], id: string) {
  const source = inventory?.length ? inventory : SEED_INVENTORY;
  return source.find((p: { id?: string }) => p?.id === id) ?? getOfficeProductById(source, id);
}

export function buyerGuideCatalogProducts(inventory: unknown[]) {
  return COST_GUIDE_PRODUCT_IDS.map((id) => productFromInventory(inventory, id)).filter(Boolean);
}

export function minClimateStoragePriceStr(inventory: unknown[]): string | null {
  const source = inventory?.length ? inventory : SEED_INVENTORY;
  const prices = ["scs-20-climate-storage", "scs-40-climate-storage"]
    .map((id) => productFromInventory(source, id))
    .map((p) => (typeof p?.price === "number" ? p.price : Number(p?.price)))
    .filter((n) => Number.isFinite(n));
  if (!prices.length) return null;
  return formatCatalogUsd(Math.min(...prices));
}

export function buildCostGuideAnswerBox(inventory: unknown[]): string | null {
  const offices = officeProductsForPage(inventory);
  const p20 = getOfficeProductById(offices, "scs-20-office");
  const p40 = getOfficeProductById(offices, "scs-40-office");
  const combo = getOfficeProductById(offices, "scs-40-combo");
  const minStorage = minClimateStoragePriceStr(inventory);

  if (!p20?.priceStr || !p40?.priceStr || !combo?.priceStr || !minStorage) {
    return null;
  }

  return `A finished 20' container office from Southern Container Solutions is ${p20.priceStr} and a 40' high cube office is ${p40.priceStr}, plus freight. Our 40' office/storage combo is ${combo.priceStr}, and climate-controlled storage containers start at ${minStorage}.`;
}

export function productHeightLabel(product: { height?: string; title?: string }) {
  if (product.height === "high cube") return "High cube";
  if (product.height === "standard") return "Standard height";
  return "—";
}

export function productWhatsIncludedShort(product: {
  description?: string;
  features?: string[];
}) {
  if (product.description) {
    const sentence = product.description.split(".")[0];
    return sentence.endsWith(".") ? sentence : `${sentence}.`;
  }
  if (product.features?.[0]) return product.features[0];
  return "See product page for full build spec.";
}

export function productShopPath(product: { id?: string; slug?: string }) {
  return `/shop/${getProductPathSlug(product)}`;
}

export function pickResourceArticleImages(inventory: unknown[], fallbackPath: string): string[] {
  const offices = officeProductsForPage(inventory);
  const forty = getOfficeProductById(offices, "scs-40-office");
  const urls = forty ? listingImageUrls(forty) : [];
  const local = urls.find((u) => u.startsWith("/"));
  if (local) return [local];
  return [fallbackPath];
}

/** Shared finished-office spec bullets (offices and combo office side). */
export const STANDARD_OFFICE_SPEC_BULLETS = [
  '2-inch closed-cell spray foam insulation',
  "12,000 BTU LG mini-split heat pump for heating and cooling",
  "Moisture-resistant PVC wall and ceiling panels",
  "LED interior lighting and exterior photocell light above the entry",
  "Jobsite breaker panel for tying in temporary power",
  "Sliding windows with welded steel security bars",
  '36-inch steel man door with deadbolt and operational cargo doors',
];