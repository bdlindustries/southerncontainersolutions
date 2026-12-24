import { getOfficeProductById } from "@/lib/officeProducts";
import { availabilityTableText } from "@/lib/siteMessages";

/**
 * Comparison rows for /container-offices. Prices and availability from live product data.
 */
export function buildOfficeComparisonRows(products) {
  const p20 = getOfficeProductById(products, "scs-20-office");
  const p40 = getOfficeProductById(products, "scs-40-office");
  const combo = getOfficeProductById(products, "scs-40-combo");

  const price = (p) => (p?.priceStr ? `${p.priceStr} + freight` : "See shop");

  return [
    {
      label: "Price",
      col20: price(p20),
      col40: price(p40),
      colCombo: price(combo),
    },
    {
      label: "Container height",
      col20: "Standard height",
      col40: "High cube",
      colCombo: "High cube",
    },
    {
      label: "Insulation",
      col20: '2" closed cell spray foam',
      col40: '2" closed cell spray foam',
      colCombo: '2" closed cell spray foam (office side)',
    },
    {
      label: "Climate control",
      col20: "12,000 BTU LG mini split heat pump with dedicated surge protection",
      col40: "12,000 BTU LG mini split heat pump with dedicated surge protection",
      colCombo: "12,000 BTU LG mini split (office side)",
    },
    {
      label: "Interior finish",
      col20: "Moisture resistant PVC wall and ceiling panels",
      col40: "Moisture resistant PVC wall and ceiling panels",
      colCombo: "PVC finish on office side; unfinished secure storage bay",
    },
    {
      label: "Lighting",
      col20: "2 interior LED lights + exterior photocell light",
      col40: "4 interior LED lights + exterior photocell light",
      colCombo: "Office side: 2 interior LED + exterior photocell; storage: 2× 4' LED overheads",
    },
    {
      label: "Electrical",
      col20: "10 interior outlets + one 20 amp exterior outlet",
      col40: "18 interior outlets + one 20 amp exterior outlet",
      colCombo: "Office: 10 interior + one 20 amp exterior; storage: 2× 4plex outlets",
    },
    {
      label: "Windows",
      col20: 'One 42"x30" sliding window with steel security bars',
      col40: 'Two 42"x30" sliding windows with steel security bars',
      colCombo: 'One 42"x30" sliding window with steel security bars (office)',
    },
    {
      label: "Door access",
      col20: '36" steel man door with keyed lock + operational cargo doors',
      col40: '36" steel man door with keyed lock + operational cargo doors',
      colCombo:
        "36\" man door, interior man door to storage, cargo doors on storage side, high security lockbox",
    },
    {
      label: "Availability",
      col20: availabilityTableText(p20?.availability),
      col40: availabilityTableText(p40?.availability),
      colCombo: availabilityTableText(combo?.availability),
    },
  ];
}