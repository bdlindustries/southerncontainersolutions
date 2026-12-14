import { notFound } from "next/navigation";
import ServiceAreaLanding from "@/components/ServiceAreaLanding";
import {
  getAllLocationSlugs,
  isKnownLocationSlug,
  normalizeLocationSlug,
  resolveLocationArea,
} from "@/lib/locationSlugs";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import {
  buildLocationBreadcrumbJsonLd,
  getLocationPageMetadata,
} from "@/lib/locationSeo";
import {
  buildLocationFaqJsonLd,
  buildLocationServiceJsonLd,
} from "@/lib/locationServiceJsonLd";
import { resolveLocationOfficeSummary } from "@/lib/locationOfficeSummary";
import { getLiveInventory } from "@/lib/firebase";

async function metadataForLocation(cityParam) {
  if (!isKnownLocationSlug(cityParam)) return { title: "Service Area Not Found" };
  const area = resolveLocationArea(cityParam);
  if (!area) return { title: "Service Area Not Found" };
  const inventory = await getLiveInventory();
  const canonicalSlug = normalizeLocationSlug(area.slug);
  const path = `/locations/${canonicalSlug}`;
  const { title: pageTitle, description: pageDescription } = getLocationPageMetadata(
    area,
    inventory,
  );
  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: path },
    openGraph: pageOpenGraph(path, {
      title: pageTitle,
      description: pageDescription,
    }),
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllLocationSlugs().map((city) => ({ city }));
}

export async function generateMetadata({ params }) {
  const { city } = await params;
  return metadataForLocation(city);
}

export default async function LocationPage({ params }) {
  const { city } = await params;
  if (!isKnownLocationSlug(city)) notFound();
  const area = resolveLocationArea(city);
  if (!area) notFound();

  const inventory = await getLiveInventory();
  const officeSummary = resolveLocationOfficeSummary(inventory);
  const serviceJsonLd = buildLocationServiceJsonLd(area);
  const breadcrumbJsonLd = buildLocationBreadcrumbJsonLd(area);
  const faqJsonLd = buildLocationFaqJsonLd(area.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      ) : null}
      <ServiceAreaLanding area={area} officeSummary={officeSummary} />
    </>
  );
}