import { getOfficeProductById } from "@/lib/officeProducts";

const PHONE_DISPLAY = "(985) 251-2316";

/** Visible + JSON-LD FAQ copy (built from product prices when available). */
export function buildContainerOfficeFaqs(products) {
  const p20 = getOfficeProductById(products, "scs-20-office");
  const p40 = getOfficeProductById(products, "scs-40-office");
  const combo = getOfficeProductById(products, "scs-40-combo");

  let costAnswer = "";
  if (p20?.priceStr && p40?.priceStr && combo?.priceStr) {
    costAnswer = `Our finished 20' office container is ${p20.priceStr} and our 40' office container is ${p40.priceStr}, plus freight. The 40' office/storage combo is ${combo.priceStr} plus freight. See our container office cost guide at /resources/container-office-cost for what adds to your total. Current prices are always listed on our shop page.`;
  } else if (p20?.priceStr && p40?.priceStr) {
    costAnswer = `Our finished 20' office container is ${p20.priceStr} and our 40' office container is ${p40.priceStr}, plus freight. Current prices are always listed on our shop page.`;
  }

  const faqs = [];

  if (costAnswer) {
    faqs.push({
      question: "How much does a shipping container office cost?",
      answer: costAnswer,
    });
  }

  faqs.push(
    {
      question: "What comes standard in your container offices?",
      answer:
        "Every finished office includes 2-inch closed-cell spray foam insulation, a 12,000 BTU LG mini-split heat pump for heating and cooling, moisture-resistant PVC wall and ceiling panels, LED lighting, interior outlets with a 20-amp exterior outlet, sliding windows with steel security bars, a 36-inch steel man door with a keyed lock, and working cargo doors.",
    },
    {
      question: "How fast can I get a container office?",
      answer:
        "In-stock units are ready to ship. Custom builds typically take 4 to 6 weeks, and we often finish sooner depending on inventory and materials.",
    },
    {
      question: "Do you deliver?",
      answer:
        "Yes. We coordinate delivery across the continental U.S. through third-party tilt-bed carriers. Freight is quoted by distance and site access and is paid directly to the trucking company.",
    },
    {
      question: "What do I need to prepare my site?",
      answer:
        "A relatively flat, firm surface such as compacted dirt, gravel, shell, asphalt or concrete, with about 60 feet of straight clearance for a 20' unit or about 100 to 120 feet for a 40' unit, and no low power lines or branches over the drop zone.",
    },
    {
      question: "Do I need a permit for a container office?",
      answer:
        "Permit requirements depend on where the unit is going. Check with your local parish or city permitting office before delivery.",
    },
    {
      question: "Do you offer financing?",
      answer: "No. Units are paid in full before delivery.",
    },
    {
      question: "Can I rent a container office instead of buying?",
      answer: `Yes. Rentals are available through our partner Big Rentals. Call ${PHONE_DISPLAY} for availability and a delivery quote.`,
    },
    {
      question: "Can you customize a container office?",
      answer:
        "Yes. We handle modifications like an extra window, custom door placement, a half bath or an electrical upgrade, and we provide a firm quote and timeline.",
    },
    {
      question: "How do I power a container office?",
      answer:
        "Each finished office has a breaker panel. Your electrician ties in temporary power from a jobsite generator or temporary service pole. Verify amperage requirements with your electrician before energizing the unit.",
    },
    {
      question: "Are your containers standard or high cube?",
      answer:
        "Our 40' units are built from high cube containers. Our 20' units are standard height.",
    },
    {
      question: "Can I see a unit before I buy?",
      answer: `Yes, by appointment only. Call ${PHONE_DISPLAY} to set up a time.`,
    },
  );

  return faqs;
}