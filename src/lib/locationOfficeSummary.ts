import { SEED_INVENTORY } from "@/lib/data";
import { getOfficeProductById } from "@/lib/officeProducts";
import { getProductPathSlug } from "@/lib/data";

export type LocationOfficeSummary = {
  price20: string | null;
  price40: string | null;
  path20: string;
  path40: string;
};

export function resolveLocationOfficeSummary(
  inventory: { id: string; priceStr?: string }[] | null | undefined,
): LocationOfficeSummary {
  const source = inventory?.length ? inventory : SEED_INVENTORY;
  const p20 = getOfficeProductById(source, "scs-20-office");
  const p40 = getOfficeProductById(source, "scs-40-office");

  return {
    price20: p20?.priceStr ?? null,
    price40: p40?.priceStr ?? null,
    path20: `/shop/${getProductPathSlug(p20 ?? { id: "scs-20-office", slug: "scs-20-office" })}`,
    path40: `/shop/${getProductPathSlug(p40 ?? { id: "scs-40-office", slug: "scs-40-office" })}`,
  };
}