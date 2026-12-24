import Link from "next/link";
import { ArrowRight, MapPin, PackageOpen } from "lucide-react";
import ScsImage, { SCS_IMAGE_SIZES_GALLERY_MAIN } from "@/components/ScsImage";
import LocationOfficeSummaryBlock from "@/components/LocationOfficeSummaryBlock";
import { resolveLocationGallery } from "@/lib/locationGallery";
import { getNearbyLocationSlugs } from "@/lib/locationSeo";
import { normalizeLocationSlug, resolveLocationArea } from "@/lib/locationSlugs";
import { tier3RedirectDestination } from "@/lib/tier3LocationConsolidation";
import { STATE_HUB_RENTAL_LINE } from "@/lib/stateHubConfig";
import LocationProjectLinks from "@/components/LocationProjectLinks";

const FAR_RENTAL_STATES = new Set(["TX", "MS", "AL", "FL"]);

function neighborHref(slug) {
  const normalized = normalizeLocationSlug(slug);
  const tier3 = tier3RedirectDestination(normalized);
  if (tier3) return tier3;
  return `/locations/${normalized}`;
}

export default function ServiceAreaLanding({ area, officeSummary }) {
  const gallery = resolveLocationGallery(area.slug);
  const slug = normalizeLocationSlug(area.slug);
  const isDeliveryGallery = gallery.heading.startsWith("Our Delivery");

  const industryHeading =
    area.sectionHeadings?.industry ??
    `${area.city} Jobsite and Industrial Applications`;
  const deliveryHeading =
    area.sectionHeadings?.delivery ?? `Delivery Logistics in ${area.city}, ${area.state}`;
  const climateHeading =
    area.sectionHeadings?.climate ??
    `Climate-Controlled Shipping Container Offices in ${area.city}, ${area.state}`;

  const nearbyAreas = getNearbyLocationSlugs(area)
    .map((s) => resolveLocationArea(s))
    .filter(Boolean);

  return (
    <div className="min-h-screen bg-bone animate-in fade-in duration-300">
      <header className="bg-concrete py-16 md:py-24 border-b-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="inline-flex items-center gap-2 bg-white border border-edge text-subtle px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
            <MapPin className="w-4 h-4 text-accent" />
            <span>
              {area.city}, {area.state}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-6 max-w-4xl">
            {area.heroHeadline}
          </h1>
          <h2 className="text-xl text-subtle font-medium max-w-3xl leading-relaxed">
            {area.heroSub}
          </h2>
          {isDeliveryGallery ? (
            <Link
              href="/shop"
              className="btn-primary mt-8 inline-flex items-center justify-center gap-2 px-8 py-4 text-lg transition"
            >
              <PackageOpen className="w-5 h-5" />
              Shop Inventory
            </Link>
          ) : null}
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 md:py-20 space-y-12">
        <nav aria-label="Breadcrumb" className="text-sm font-semibold text-subtle -mt-4">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/locations" className="hover:text-accent transition-colors">
                Locations
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink">
              {area.city}, {area.state}
            </li>
          </ol>
        </nav>

        {area.localUniqueIntro ? (
          <section className="bg-white rounded border border-edge p-8 md:p-10">
            {area.uniqueIntroMode !== "lead" ? (
              <h2 className="text-2xl font-extrabold text-ink mb-4">
                Shipping Container Offices &amp; Storage in {area.city}
              </h2>
            ) : null}
            <p className="text-ink text-lg leading-relaxed">{area.localUniqueIntro}</p>
          </section>
        ) : null}

        {gallery.photos.length > 0 ? (
          <section>
            <h2 className="text-2xl font-extrabold text-ink mb-6">{gallery.heading}</h2>
            <div className={gallery.photos.length > 1 ? "grid grid-cols-1 gap-6" : ""}>
              {gallery.photos.map((image, index) => (
                <figure
                  key={image.src}
                  className="overflow-hidden rounded border border-edge relative w-full aspect-[4/3] bg-concrete"
                >
                  <ScsImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={SCS_IMAGE_SIZES_GALLERY_MAIN}
                    priority={index === 0}
                    className="object-cover"
                  />
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <section className="bg-white rounded border border-edge p-8 md:p-10">
          <h2 className="text-2xl font-extrabold text-ink mb-6">{industryHeading}</h2>
          <p className="text-ink text-lg leading-relaxed whitespace-pre-line">
            {area.localIndustryFocus}
          </p>
          {area.industryLinks?.length ? (
            <ul className="mt-6 flex flex-wrap gap-3">
              {area.industryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center rounded border border-edge bg-white px-4 py-2 text-sm font-bold text-ink hover:border-accent hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <section className="bg-white rounded border border-edge p-8 md:p-10 space-y-4">
          <h2 className="text-2xl font-extrabold text-ink">{deliveryHeading}</h2>
          <p className="text-ink text-lg leading-relaxed whitespace-pre-line">
            {area.localDeliveryLogistics}
          </p>
          <p className="text-ink font-bold text-lg leading-relaxed">
            Primary {area.city} Delivery Routes: {area.localHighways}
          </p>
          {area.deliveryLinks?.length ? (
            <ul className="mt-4 flex flex-wrap gap-3">
              {area.deliveryLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center rounded border border-edge bg-white px-4 py-2 text-sm font-bold text-ink hover:border-accent hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <LocationProjectLinks slug={area.slug} />

        {!area.hideClimateSection && area.localClimateSpecs ? (
          <section className="bg-white rounded border border-edge p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-ink mb-6">{climateHeading}</h2>
            <p className="text-ink text-lg leading-relaxed whitespace-pre-line">
              {area.localClimateSpecs}
            </p>
          </section>
        ) : null}

        {area.buildModifications ? (
          <section className="bg-white rounded border border-edge p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-ink mb-8">
              {area.buildModifications.heading}
            </h2>
            <div className="grid gap-8 sm:grid-cols-2">
              {area.buildModifications.groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-lg font-extrabold text-ink mb-4">{group.title}</h3>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-ink text-base leading-relaxed"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {area.localShopRentalsParagraph ? (
          <section className="bg-concrete rounded border border-edge p-8 md:p-10">
            <h2 className="text-xl font-extrabold text-ink mb-4">
              {area.buyRentSectionHeading ??
                `Buy, Rent, or Store on Your ${area.city} Jobsite`}
            </h2>
            <p className="text-ink text-lg leading-relaxed">
              {area.localShopRentalsParagraph}{" "}
              <Link
                href="/container-offices"
                className="font-bold text-accent hover:text-accent underline"
              >
                shipping container offices for sale
              </Link>
              ,{" "}
              <Link href="/shop" className="font-bold text-accent hover:text-accent underline">
                shop inventory
              </Link>
              ,{" "}
              <Link
                href="/climate-controlled-storage-containers"
                className="font-bold text-accent hover:text-accent underline"
              >
                climate-controlled storage
              </Link>
              , and{" "}
              <Link href="/rentals" className="font-bold text-accent hover:text-accent underline">
                rentals
              </Link>
              .
            </p>
          </section>
        ) : null}

        {area.permitsParagraph ? (
          <section className="bg-white rounded border border-edge p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-ink mb-4">Permits</h2>
            <p className="text-ink text-lg leading-relaxed">{area.permitsParagraph}</p>
          </section>
        ) : null}

        {area.showRecentProjectsLink ? (
          <section className="bg-white rounded border border-edge p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-ink mb-4">Recent Projects</h2>
            <p className="text-ink text-lg leading-relaxed">
              See documented container office and storage deliveries across Louisiana on our{" "}
              <Link href="/projects" className="font-bold text-accent hover:text-accent underline">
                projects hub
              </Link>
              .
            </p>
          </section>
        ) : null}

        {nearbyAreas.length > 0 ? (
          <section className="bg-white rounded border border-edge p-8 md:p-10">
            <h2 className="text-2xl font-extrabold text-ink mb-4">Nearby Service Areas</h2>
            <p className="text-subtle mb-4">
              We also deliver finished shipping container offices to communities around {area.city}:
            </p>
            <ul className="flex flex-wrap gap-3">
              {nearbyAreas.map((neighbor) => (
                <li key={neighbor.slug}>
                  <Link
                    href={neighborHref(neighbor.slug)}
                    className="inline-flex items-center rounded border border-edge bg-white px-4 py-2 text-sm font-bold text-ink hover:border-accent hover:text-accent transition-colors"
                  >
                    {neighbor.city}, {neighbor.state}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {officeSummary ? <LocationOfficeSummaryBlock summary={officeSummary} /> : null}

        <div className="flex flex-col sm:flex-row gap-4 sm:items-start">
          <div className="flex-1 flex flex-col gap-3">
            <Link
              href="/shop"
              className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 transition-colors"
            >
              <PackageOpen className="w-5 h-5" />
              View Available Units
            </Link>
            {area.state === "LA" ? (
              <Link
                href="/rentals"
                className="inline-flex items-center justify-center gap-1 text-sm font-semibold text-subtle hover:text-accent border border-edge hover:border-accent px-6 py-2.5 rounded transition-colors text-center"
              >
                Need it for a shorter job? Explore rentals through our partner Big Rentals →
              </Link>
            ) : FAR_RENTAL_STATES.has(area.state) ? (
              <p className="text-sm font-semibold text-subtle border border-edge px-6 py-2.5 rounded leading-relaxed">
                Need a long-term rental? {STATE_HUB_RENTAL_LINE}
              </p>
            ) : null}
          </div>
          <Link
            href="/delivery"
            className="btn-secondary flex-1 inline-flex items-center justify-center gap-2 px-8 py-4 transition-colors"
          >
            Request Delivery Quote
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        <section className="bg-white rounded border border-edge p-8 md:p-10">
          <h2 className="text-2xl font-extrabold text-ink mb-6">
            Frequently Asked Questions in {area.city}
          </h2>
          <div className="divide-y divide-edge border border-edge rounded overflow-hidden">
            {area.faqs.map((faq) => (
              <details key={faq.question} className="group bg-bone open:bg-white">
                <summary className="cursor-pointer list-none px-6 py-4 font-bold text-ink hover:text-accent transition-colors flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-accent text-xl leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-5 text-ink leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}