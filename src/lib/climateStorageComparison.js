import { getClimateProductByRole } from "@/lib/climateStorageProducts";
import { availabilityTableText } from "@/lib/siteMessages";

export function buildClimateStorageComparisonRows(products) {
  const p20 = getClimateProductByRole(products, "20");
  const p40 = getClimateProductByRole(products, "40");
  const price = (p) => (p?.priceStr ? `${p.priceStr} + freight` : "See shop");

  return [
    { label: "Price", col20: price(p20), col40: price(p40) },
    {
      label: "Height",
      col20: "Standard height",
      col40: "High cube",
    },
    {
      label: "Insulation",
      col20: '2" closed-cell spray foam',
      col40: '2" closed-cell spray foam throughout',
    },
    {
      label: "Climate control",
      col20:
        "12,000 BTU LG mini-split heat pump (AC & heat) with dedicated surge protection",
      col40: "12,000 BTU LG mini-split with dedicated surge protection",
    },
    {
      label: "Electrical",
      col20: "Jobsite breaker panel, 1 interior outlet, 1 exterior GFCI outlet",
      col40: "Electrical panel with 8 breakers (4 open), 1 interior outlet",
    },
    {
      label: "Lighting",
      col20: "1 interior LED light",
      col40: "1 interior LED overhead light",
    },
    {
      label: "Cargo access",
      col20: "Original operational cargo doors",
      col40: "Original operational cargo doors",
    },
    {
      label: "Availability",
      col20: availabilityTableText(p20?.availability),
      col40: availabilityTableText(p40?.availability),
    },
  ];
}