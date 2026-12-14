import { SEED_INVENTORY, getProductPathSlug } from "@/lib/data";
import { getOfficeProductById } from "@/lib/officeProducts";

function climateFromSeed(id: string) {
  return SEED_INVENTORY.find((row) => row.id === id);
}

export function resolveProjectProductContext(
  catalogId: string,
  inventory: { id: string; features?: string[]; listingFeatures?: string[] }[] | null | undefined,
) {
  const source = inventory?.length ? inventory : SEED_INVENTORY;
  const office = getOfficeProductById(source, catalogId);
  const climate = climateFromSeed(catalogId);
  const product = office ?? climate;
  if (!product) return null;

  const features =
    Array.isArray(product.features) && product.features.length > 0
      ? product.features
      : [];

  return {
    href: `/shop/${getProductPathSlug(product)}`,
    features: features.slice(0, 6),
  };
}