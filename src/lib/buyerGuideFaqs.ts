import type { ServiceAreaFaq } from "@/lib/serviceAreaDefaults";
import { PHONE_DISPLAY as PHONE } from "@/lib/phone";


export const COST_GUIDE_FAQS: ServiceAreaFaq[] = [
  {
    question: "Does the price include delivery?",
    answer: "No. Prices are plus freight, which is quoted by distance and site access.",
  },
  {
    question: "Is the HVAC included?",
    answer: "Yes. Every finished office includes a 12,000 BTU LG mini-split heat pump.",
  },
  {
    question: "Do you offer financing?",
    answer: "No. Units are paid in full before delivery.",
  },
  {
    question: "Can I see a unit before buying?",
    answer: `Yes, by appointment only. Call ${PHONE}.`,
  },
];

export const OFFICE_VS_TRAILER_FAQS: ServiceAreaFaq[] = [
  {
    question: "Can a container office sit on the same pad as a mobile trailer?",
    answer:
      "Both need a firm, relatively flat surface. Container offices sit at ground level without trailer stairs, blocking, or skirting. Trailers typically need leveling, tie-downs, and steps.",
  },
  {
    question: "Which option handles Gulf South humidity better?",
    answer:
      "Our finished container offices use 2-inch closed-cell spray foam and a 12,000 BTU LG mini-split on every office build—an insulated steel shell with a continuous vapor barrier, not fiberglass in a wood-frame trailer wall.",
  },
  {
    question: "Can I move a container office later?",
    answer:
      "Yes. Relocating either option requires a truck. Container offices need tilt-bed clearance similar to delivery—about 60 feet of straight run for a 20' unit and about 100 to 120 feet for a 40' high cube.",
  },
  {
    question: "Do you sell bare shipping containers?",
    answer:
      "No. Southern Container Solutions builds finished container offices and climate-controlled storage—we do not sell empty containers for DIY conversion.",
  },
];

export const TWENTY_VS_FORTY_FAQS: ServiceAreaFaq[] = [
  {
    question: "Is the 40' a high cube?",
    answer:
      "Yes. Our 40' units are built from high cube containers; our 20' units are standard height.",
  },
  {
    question: "Does freight change between a 20' and 40' office?",
    answer:
      "Freight is quoted by distance and site access for either length. A 40' unit also needs more straight clearance on site—about 100 to 120 feet versus about 60 feet for a 20'.",
  },
  {
    question: "When does the office/storage combo make sense?",
    answer:
      "The combo pairs a finished 20' office spec with a lockable 20' storage bay in one 40' high cube shell—one drop when you need desks and dry gear storage on the same pad.",
  },
];