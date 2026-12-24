import type { ServiceAreaFaq } from "@/lib/serviceAreaDefaults";
import { PHONE_DISPLAY } from "@/lib/phone";
import { LEAD_TIME_ANSWER } from "@/lib/siteMessages";

export function buildStateHubFaqs(stateName: string): ServiceAreaFaq[] {
  return [
    {
      question: `How is delivery to ${stateName} priced?`,
      answer:
        `Freight is quoted by distance and site access from our Covington, Louisiana build yard and is paid directly to the third-party tilt-bed carrier. Call ${PHONE_DISPLAY} with your jobsite address for a quote.`,
    },
    {
      question: "How long does it take to get a container office?",
      answer:
        LEAD_TIME_ANSWER,
    },
    {
      question: "Do you offer financing?",
      answer: "No. Units are paid in full before delivery.",
    },
    {
      question: `Are rentals available for ${stateName} jobsites?`,
      answer:
        `Long-term rentals are available through our partner Big Rentals. Delivery is quoted by distance. Call ${PHONE_DISPLAY} for a quote.`,
    },
  ];
}