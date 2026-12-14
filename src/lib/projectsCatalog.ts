import type { GalleryImage } from "@/lib/galleryImages";
import { GALLERY_IMAGES } from "@/lib/galleryImages";

export type ProjectSlug =
  | "belle-chasse-container-office"
  | "port-sulphur-lng-project-office"
  | "cameron-parish-climate-storage"
  | "houma-container-office";

export type ProjectCatalogEntry = {
  slug: ProjectSlug;
  h1: string;
  metaDescription: string;
  indexSummary: string;
  projectSlug: ProjectSlug;
  locationFact: string;
  unitTypeFact: string;
  deliveryMethodFact: string;
  productCatalogId: string;
  shopProductLabel: string;
  needOneLikeThisPrimaryHref: string;
  needOneLikeThisPrimaryLabel: string;
  theJob: string[];
  whatWeDeliveredLead: string;
  useHoumaBuildModifications?: boolean;
};

const PHONE = "(985) 251-2316";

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
    h1: "Remote Container Office for an LNG Project, Port Sulphur Area",
    metaDescription: `Custom remote container office loaded and delivered for LNG project mobilization in Plaquemines Parish, near the Port Sulphur area. ${PHONE}`,
    indexSummary:
      "Remote office loaded for LNG project site delivery in Plaquemines Parish, Port Sulphur area.",
    projectSlug: "port-sulphur-lng-project-office",
    locationFact: "Plaquemines Parish, Port Sulphur area, LA",
    unitTypeFact: "Custom remote container office",
    deliveryMethodFact: "Tilt-bed transport; ground-level placement",
    productCatalogId: "scs-40-office",
    shopProductLabel: "40′ container office builds",
    needOneLikeThisPrimaryHref: "/container-offices",
    needOneLikeThisPrimaryLabel: "container offices",
    theJob: [
      "We built and loaded a custom remote container office for LNG project mobilization in Plaquemines Parish, near the Port Sulphur area.",
      "The unit left our Covington build yard ready for site power and immediate use after tilt-bed delivery.",
    ],
    whatWeDeliveredLead:
      "This mobilization was a custom remote container office suited to an LNG project jobsite in Plaquemines Parish.",
  },
  {
    slug: "cameron-parish-climate-storage",
    h1: "Climate-Controlled Storage Delivery, Cameron Parish, LA",
    metaDescription: `Climate-controlled storage staged, loaded on a tilt-bed, and placed on a prepared pad at an LNG project site in Cameron Parish, LA. ${PHONE}`,
    indexSummary:
      "Climate-controlled storage staged, loaded on a tilt-bed, and placed on a prepared pad in Cameron Parish.",
    projectSlug: "cameron-parish-climate-storage",
    locationFact: "Cameron Parish, LA (LNG project site)",
    unitTypeFact: "Climate-controlled storage container (40′ high cube)",
    deliveryMethodFact: "Tilt-bed trailer; ground-level placement on a prepared pad",
    productCatalogId: "scs-40-climate-storage",
    shopProductLabel: "40′ climate-controlled storage container",
    needOneLikeThisPrimaryHref: "/climate-controlled-storage-containers",
    needOneLikeThisPrimaryLabel: "climate-controlled storage containers",
    theJob: [
      "A climate-controlled storage container was staged at our yard, loaded on a tilt-bed trailer, and positioned at ground level on a prepared pad at an LNG project site in Cameron Parish.",
      "Ground-level placement keeps staging tight on industrial footprints without stair towers.",
    ],
    whatWeDeliveredLead:
      "This site received a climate-controlled storage container built for Gulf South humidity and heat.",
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