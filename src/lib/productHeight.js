/** Container height for listings (40' = high cube, 20' = standard). */

const HEIGHT_BY_CATALOG_ID = {
  "scs-20-office": "standard",
  "scs-20-climate-storage": "standard",
  T9zMYdawbuAyL4Lh9Mq1: "standard",
  "scs-40-office": "high cube",
  "scs-40-combo": "high cube",
  "scs-40-climate-storage": "high cube",
  C2k0uxNu5N8fNWRdGaTC: "high cube",
};

export function resolveProductHeight(product) {
  const explicit = product?.height;
  if (explicit === "high cube" || explicit === "standard") {
    return explicit;
  }
  const slug = typeof product?.slug === "string" ? product.slug.trim() : "";
  return (
    HEIGHT_BY_CATALOG_ID[product?.id] ??
    HEIGHT_BY_CATALOG_ID[slug] ??
    null
  );
}

export function formatProductHeightLabel(height) {
  if (height === "high cube") return "High cube";
  if (height === "standard") return "Standard height";
  return null;
}