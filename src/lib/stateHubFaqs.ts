import type { ServiceAreaFaq } from "@/lib/serviceAreaDefaults";

export function buildStateHubFaqs(stateName: string): ServiceAreaFaq[] {
  return [
    {
      question: `How is delivery to ${stateName} priced?`,
      answer:
        "Freight is quoted by distance and site access from our Covington, Louisiana build yard and is paid directly to the third-party tilt-bed carrier. Call (985) 251-2316 with your jobsite address for a quote.",
    },
    {
      question: "How long does it take to get a container office?",
      answer:
        "In-stock units are ready to ship. Build-to-order units typically take 4 to 6 weeks, and we often finish sooner depending on inventory and materials.",
    },
    {
      question: "Do you offer financing?",
      answer: "No. Units are paid in full before delivery.",
    },
    {
      question: `Are rentals available for ${stateName} jobsites?`,
      answer:
        "Long-term rentals are available through our partner Big Rentals. Delivery is quoted by distance. Call (985) 251-2316 for a quote.",
    },
  ];
}