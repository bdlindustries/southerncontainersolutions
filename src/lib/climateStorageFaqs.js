import { getClimateProductByRole } from "@/lib/climateStorageProducts";
import { PHONE_DISPLAY as PHONE } from "@/lib/phone";
import { LEAD_TIME_ANSWER } from "@/lib/siteMessages";


export function buildClimateStorageFaqs(products) {
  const p20 = getClimateProductByRole(products, "20");
  const p40 = getClimateProductByRole(products, "40");

  let costAnswer = "";
  if (p20?.priceStr && p40?.priceStr) {
    costAnswer = `Our 20' climate-controlled storage container is ${p20.priceStr} and our 40' is ${p40.priceStr}, plus freight. Current prices are always listed on our shop page.`;
  }

  const faqs = [];

  if (costAnswer) {
    faqs.push({
      question: "How much is a climate-controlled storage container?",
      answer: costAnswer,
    });
  }

  faqs.push(
    {
      question: "How is the container climate controlled?",
      answer:
        "It's insulated with 2-inch spray foam and cooled and heated by a 12,000 BTU LG mini-split heat pump, with LED lighting and an electrical panel ready for power.",
    },
    {
      question: "Are the containers standard or high cube?",
      answer:
        "Our 40' units are built from high cube containers. Our 20' units are standard height.",
    },
    {
      question: "How do I power it?",
      answer:
        "The unit has an electrical panel. Have your electrician connect it to your power source and confirm the amperage before energizing.",
    },
    {
      question: "How long does it take?",
      answer:
        LEAD_TIME_ANSWER,
    },
    {
      question: "Do you deliver?",
      answer:
        "Yes. We coordinate third-party tilt-bed delivery across the continental U.S. Freight is quoted by distance and site access and is paid directly to the trucking company.",
    },
    {
      question: "Do I need a permit?",
      answer:
        "Check with your local parish or city permitting office before delivery.",
    },
    {
      question: "Do you offer financing?",
      answer: "No. Units are paid in full before delivery.",
    },
    {
      question: "Can I see a unit first?",
      answer: `Yes, by appointment only. Call ${PHONE} to set up a time.`,
    },
  );

  return faqs;
}