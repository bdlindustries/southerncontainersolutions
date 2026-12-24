import { PHONE_DISPLAY } from "@/lib/phone";
export type ResourceBuyerGuideSlug =
  | "container-office-cost"
  | "container-office-vs-office-trailer"
  | "20ft-vs-40ft-container-office";

export type ResourceBuyerGuideEntry = {
  slug: ResourceBuyerGuideSlug;
  title: string;
  description: string;
  h1: string;
  readMinutes: number;
  /** Public path under /public for Article `image` when product photos are absent. */
  fallbackImagePath: string;
};

export const RESOURCE_BUYER_GUIDES: Record<ResourceBuyerGuideSlug, ResourceBuyerGuideEntry> = {
  "container-office-cost": {
    slug: "container-office-cost",
    title: "How Much Does a Container Office Cost in Louisiana? (2026)",
    description:
      "Real published prices for finished 20' and 40' container offices built in Covington, LA, plus what changes your total: freight, site prep, power and permits.",
    h1: "How Much Does a Shipping Container Office Cost in Louisiana?",
    readMinutes: 8,
    fallbackImagePath: "/City-Pages-Pics/IMG_1042.webp",
  },
  "container-office-vs-office-trailer": {
    slug: "container-office-vs-office-trailer",
    title: "Container Office vs Office Trailer: Gulf South Jobsites",
    description:
      `Container offices vs mobile trailers on Louisiana jobsites—setup, security, humidity, and when each fits. Built in Covington, LA. ${PHONE_DISPLAY}.`,
    h1: "Container Office vs Mobile Office Trailer",
    readMinutes: 7,
    fallbackImagePath: "/City-Pages-Pics/Houma-Delivery-1.jpg",
  },
  "20ft-vs-40ft-container-office": {
    slug: "20ft-vs-40ft-container-office",
    title: "20 ft vs 40 ft Container Office: Which Size Do You Need?",
    description:
      "Compare our 20' standard-height and 40' high cube container offices and the office/storage combo: windows, outlets, lighting, layout and price.",
    h1: "20 ft vs 40 ft Container Office: Which Size Do You Need?",
    readMinutes: 6,
    fallbackImagePath: "/City-Pages-Pics/IMG_1042.webp",
  },
};

export const RESOURCE_BUYER_GUIDE_SLUGS = Object.keys(
  RESOURCE_BUYER_GUIDES,
) as ResourceBuyerGuideSlug[];

export function getResourceBuyerGuide(slug: string): ResourceBuyerGuideEntry | undefined {
  return RESOURCE_BUYER_GUIDES[slug as ResourceBuyerGuideSlug];
}