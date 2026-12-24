import type { GalleryImage } from "@/lib/galleryImages";
import { GALLERY_IMAGES } from "@/lib/galleryImages";
import { PHONE_DISPLAY as PHONE } from "@/lib/phone";

export type ProjectSlug =
  | "belle-chasse-container-office"
  | "port-sulphur-lng-project-office"
  | "cameron-parish-climate-storage"
  | "houma-container-office";

export type ProjectCatalogEntry = {
  slug: ProjectSlug;
  h1: string;
  /** Shorter <title> text when the H1 would push the title past ~60 characters. */
  metaTitle?: string;
  metaDescription: string;
  indexSummary: string;
  projectSlug: ProjectSlug;
  locationFact: string;
  unitTypeFact: string;
  deliveryMethodFact: string;
  /** Year only (no month), when confirmed. */
  yearFact?: string;
  unitsFact?: string;
  productCatalogId: string;
  shopProductLabel: string;
  needOneLikeThisPrimaryHref: string;
  needOneLikeThisPrimaryLabel: string;
  theJob: string[];
  whatWeDeliveredLead: string;
  useHoumaBuildModifications?: boolean;
};


export const PROJECT_SLUGS: ProjectSlug[] = [
  "belle-chasse-container-office",
  "port-sulphur-lng-project-office",
  "cameron-parish-climate-storage",
  "houma-container-office",
];

export const PROJECTS: ProjectCatalogEntry[] = [
  {
    slug: "belle-chasse-container-office",
    h1: "40' Container Office Delivery, Belle Chasse, LA",
    metaDescription: `Tilt-bed delivery of a finished 40' high cube container office to a Belle Chasse industrial yard in Plaquemines Parish, LA. Built in Covington. ${PHONE}`,
    indexSummary:
      "Finished 40′ office set ground-level at a Belle Chasse industrial yard on a tilt-bed delivery.",
    projectSlug: "belle-chasse-container-office",
    locationFact: "Belle Chasse, LA (Plaquemines Parish)",
    unitTypeFact: "40′ high cube container office",
    deliveryMethodFact: "Tilt-bed delivery; ground-level placement",
    productCatalogId: "scs-40-office",
    shopProductLabel: "40′ high cube container office",
    needOneLikeThisPrimaryHref: "/container-offices",
    needOneLikeThisPrimaryLabel: "container offices",
    theJob: [
      "Southern Container Solutions delivered a finished 40′ container office to an industrial yard in Belle Chasse, Plaquemines Parish.",
      "The unit was set at ground level so crews could walk in without trailer stairs or ramps.",
    ],
    whatWeDeliveredLead:
      "This delivery was a finished 40′ container office (high cube shell) built in Covington, LA and dropped on site with a tilt-bed truck.",
  },
  {
    slug: "port-sulphur-lng-project-office",
    h1: "Remote Container Office for Plaquemines LNG, Port Sulphur, LA",
    metaTitle: "Plaquemines LNG Container Office, Port Sulphur, LA",
    metaDescription: `One custom remote container office delivered in 2025 for Plaquemines LNG project mobilization near Port Sulphur, LA—built in Covington. ${PHONE}`,
    indexSummary:
      "One custom remote office delivered in 2025 for Plaquemines LNG mobilization near Port Sulphur, LA.",
    projectSlug: "port-sulphur-lng-project-office",
    locationFact: "Plaquemines LNG, Port Sulphur area, LA",
    unitTypeFact: "Custom remote container office",
    deliveryMethodFact: "Tilt-bed transport; ground-level placement",
    yearFact: "2025",
    unitsFact: "1",
    productCatalogId: "scs-40-office",
    shopProductLabel: "40′ container office builds",
    needOneLikeThisPrimaryHref: "/container-offices",
    needOneLikeThisPrimaryLabel: "container offices",
    theJob: [
      "Southern Container Solutions delivered one custom remote container office in 2025 for project mobilization at Plaquemines LNG near Port Sulphur, LA.",
      "The unit left our Covington build yard ready for site power and immediate use after tilt-bed delivery.",
    ],
    whatWeDeliveredLead:
      "This mobilization was one custom remote container office built for Plaquemines LNG jobsite use in Plaquemines Parish.",
  },
  {
    slug: "cameron-parish-climate-storage",
    h1: "Climate-Controlled Storage for CP2 LNG, Cameron Parish, LA",
    metaTitle: "CP2 LNG Climate-Controlled Storage, Cameron Parish, LA",
    metaDescription: `One climate-controlled storage unit delivered in 2026 to the CP2 LNG project in Cameron Parish—tilt-bed load and pad placement. ${PHONE}`,
    indexSummary:
      "One climate-controlled storage unit delivered in 2026 to CP2 LNG—tilt-bed load and pad placement in Cameron Parish.",
    projectSlug: "cameron-parish-climate-storage",
    locationFact: "CP2 LNG project site, Cameron Parish, LA",
    unitTypeFact: "Climate-controlled storage container (40′ high cube)",
    deliveryMethodFact: "Tilt-bed trailer; ground-level placement on a prepared pad",
    yearFact: "2026",
    unitsFact: "1",
    productCatalogId: "scs-40-climate-storage",
    shopProductLabel: "40′ climate-controlled storage container",
    needOneLikeThisPrimaryHref: "/climate-controlled-storage-containers",
    needOneLikeThisPrimaryLabel: "climate-controlled storage containers",
    theJob: [
      "Southern Container Solutions delivered one climate-controlled storage container to the CP2 LNG project site in 2026.",
      "The unit was staged at our yard, loaded on a tilt-bed trailer, and positioned at ground level on a prepared pad in Cameron Parish.",
    ],
    whatWeDeliveredLead:
      "This delivery was one climate-controlled storage container built for Gulf South humidity and heat at CP2 LNG.",
  },
  {
    slug: "houma-container-office",
    h1: "Custom Container Office Delivery, Houma, LA",
    metaDescription: `Custom 40' container office tilt-bed delivery to a Houma maritime staging yard—documented HVAC, electrical, and security package. ${PHONE}`,
    indexSummary:
      "40′ office delivered to a Houma maritime staging yard—documented HVAC, electrical, and security package.",
    projectSlug: "houma-container-office",
    locationFact: "Houma, LA (Terrebonne Parish)",
    unitTypeFact: "40′ container office",
    deliveryMethodFact: "Tilt-bed delivery to shell and concrete staging; ground-level placement",
    productCatalogId: "scs-40-office",
    shopProductLabel: "40′ container office",
    needOneLikeThisPrimaryHref: "/container-offices",
    needOneLikeThisPrimaryLabel: "container offices",
    theJob: [
      "We delivered a custom shipping container office to a Houma maritime staging yard for offshore supply and petrochemical logistics work.",
      "The unit was dropped flat on a firm shell and concrete pad so crews could access the man door at grade while laydown traffic kept moving.",
    ],
    whatWeDeliveredLead:
      "This Houma delivery was a 40′ finished container office with the documented modifications listed below.",
    useHoumaBuildModifications: true,
  },
];

export function getProjectBySlug(slug: string): ProjectCatalogEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function galleryImagesForProject(slug: ProjectSlug): GalleryImage[] {
  return GALLERY_IMAGES.filter((img) => img.projectSlug === slug);
}

/** Cross-links from location pages to project write-ups. */
export const LOCATION_PROJECT_LINKS: Record<
  string,
  { intro?: string; links: { href: string; label: string }[] }
> = {
  "houma-la": {
    links: [
      {
        href: "/projects/houma-container-office",
        label: "Custom container office delivery in Houma",
      },
    ],
  },
  "cameron-la": {
    links: [
      {
        href: "/projects/cameron-parish-climate-storage",
        label: "Cameron Parish climate-controlled storage delivery",
      },
    ],
  },
  "lake-charles-la": {
    links: [
      {
        href: "/projects/cameron-parish-climate-storage",
        label: "Cameron Parish climate storage delivery (southwest Louisiana LNG work)",
      },
    ],
  },
  "new-orleans-la": {
    intro: "Recent deliveries in Plaquemines Parish:",
    links: [
      {
        href: "/projects/belle-chasse-container-office",
        label: "40′ container office — Belle Chasse industrial yard",
      },
      {
        href: "/projects/port-sulphur-lng-project-office",
        label: "Remote office — Port Sulphur area LNG mobilization",
      },
    ],
  },
};