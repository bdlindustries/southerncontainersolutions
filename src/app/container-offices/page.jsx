import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import ScsImage, { SCS_IMAGE_SIZES_CARD } from "@/components/ScsImage";
import { getProductPathSlug, listingImageUrls } from "@/lib/data";
import { getLiveInventory } from "@/lib/firebase";
import { buildContainerOfficesMetadata } from "@/lib/containerOfficesMetadata";
import { buildOfficeComparisonRows } from "@/lib/containerOfficesComparison";
import { buildContainerOfficeFaqs } from "@/lib/containerOfficesFaqs";
import {
  buildContainerOfficesBreadcrumbJsonLd,
  buildContainerOfficesFaqJsonLd,
  buildContainerOfficesItemListJsonLd,
} from "@/lib/containerOfficesJsonLd";
import { CONTAINER_OFFICES_LOCATION_LINKS } from "@/lib/containerOfficesLocationLinks";
import { officeProductsForPage } from "@/lib/officeProducts";
import { CLIMATE_STORAGE_LINK_TARGET } from "@/lib/containerOfficesNotes";
import RecentProjectsStrip from "@/components/RecentProjectsStrip";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";
import { LEAD_TIME_ANSWER } from "@/lib/siteMessages";


export async function generateMetadata() {
  const inventory = await getLiveInventory();
  return buildContainerOfficesMetadata(inventory);
}

export default async function ContainerOfficesPage() {
  const inventory = await getLiveInventory();
  const officeProducts = officeProductsForPage(inventory);
  const comparisonRows = buildOfficeComparisonRows(officeProducts);
  const faqs = buildContainerOfficeFaqs(officeProducts);

  const breadcrumbLd = buildContainerOfficesBreadcrumbJsonLd();
  const itemListLd = buildContainerOfficesItemListJsonLd(officeProducts);
  const faqLd = buildContainerOfficesFaqJsonLd(faqs);

  return (
    <div className="min-h-screen bg-bone">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}

      <header className="bg-concrete py-16 md:py-24 border-b-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-6 max-w-4xl">
            Shipping Container Offices for Sale
          </h1>
          <div className="max-w-3xl space-y-5 text-lg text-subtle leading-relaxed font-medium">
            <p>
              Southern Container Solutions builds finished shipping container offices in Covington,
              Louisiana. Every office starts as a one-trip steel container and leaves our yard
              insulated, climate-controlled, wired and ready to work. You don&apos;t get a bare box
              or a trailer you have to level and skirt. Prices are published, not hidden behind a
              sales call. Pick a unit, request purchase, and we coordinate freight to your site.
            </p>
            <p>
              Want to see a unit in person? Visits are by appointment only. Call {PHONE_DISPLAY}.
            </p>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href={PHONE_TEL}
              className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </a>
            <Link
              href="/shop"
              className="btn-secondary inline-flex items-center justify-center px-8 py-4 transition-colors"
            >
              See Prices &amp; Inventory
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20 space-y-20">
        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-8">
            Container Office Models and Prices
          </h2>
          <div className="space-y-8">
            {officeProducts.map((product) => {
              const imgUrl = listingImageUrls(product)[0];
              const path = `/shop/${getProductPathSlug(product)}`;
              return (
                <div
                  key={product.id}
                  className="bg-white rounded border border-edge overflow-hidden flex flex-col lg:flex-row"
                >
                  <div className="w-full lg:w-2/5 relative p-4 lg:p-6 bg-concrete">
                    <AvailabilityBadge availability={product.availability} className="absolute top-6 left-6 z-20" />
                    {imgUrl ? (
                      <div className="relative w-full h-64 lg:h-full min-h-[16rem] rounded overflow-hidden">
                        <ScsImage
                          src={imgUrl}
                          alt={product.title}
                          fill
                          sizes={SCS_IMAGE_SIZES_CARD}
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-64 lg:min-h-[16rem] bg-concrete rounded flex items-center justify-center text-subtle font-bold">
                        Photo coming soon
                      </div>
                    )}
                  </div>
                  <div className="w-full lg:w-3/5 p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-extrabold text-ink mb-2">{product.title}</h3>
                      <p className="font-display text-3xl font-extrabold text-accent">
                        {product.priceStr}{" "}
                        <span className="text-sm text-subtle font-bold">+ freight</span>
                      </p>
                      <p className="mt-4 text-subtle leading-relaxed">{product.description}</p>
                    </div>
                    <Link
                      href={path}
                      className="btn-secondary mt-6 inline-flex items-center justify-center gap-2 py-4 text-sm transition-colors"
                    >
                      View specs and purchase <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-ink text-lg leading-relaxed">
            Need climate-controlled storage without an office build-out? See our 20&apos; and
            40&apos;{" "}
            <Link
              href={CLIMATE_STORAGE_LINK_TARGET}
              className="font-bold text-accent underline hover:text-accent"
            >
              climate-controlled storage containers
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-6">
            What Comes Standard in Our Office Containers
          </h2>
          <div className="overflow-x-auto rounded border border-edge bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-concrete text-ink">
                <tr>
                  <th className="px-4 py-3 font-extrabold">Feature</th>
                  <th className="px-4 py-3 font-extrabold">20&apos; Office</th>
                  <th className="px-4 py-3 font-extrabold">40&apos; Office</th>
                  <th className="px-4 py-3 font-extrabold">40&apos; Office/Storage Combo</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t border-edge">
                    <th className="px-4 py-3 font-bold text-ink align-top">{row.label}</th>
                    <td className="px-4 py-3 text-ink align-top">{row.col20}</td>
                    <td className="px-4 py-3 text-ink align-top">{row.col40}</td>
                    <td className="px-4 py-3 text-ink align-top">{row.colCombo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-6">Which Size Do You Need?</h2>
          <p className="text-lg text-ink mb-6 max-w-3xl leading-relaxed">
            <Link
              href="/resources/20ft-vs-40ft-container-office"
              className="font-bold text-accent underline hover:text-accent"
            >
              Read our 20 ft vs 40 ft container office guide
            </Link>{" "}
            for a side-by-side spec and price comparison from live shop data.
          </p>
          <ul className="space-y-4 text-lg text-ink leading-relaxed max-w-3xl">
            <li>
              <strong className="text-ink">20&apos;:</strong> Fits tight laydown yards,
              utility corridors and remote pads where footprint matters. A good fit for a
              superintendent or a small crew.
            </li>
            <li>
              <strong className="text-ink">40&apos;:</strong> Room for multiple workstations,
              plan tables or a divided layout.
            </li>
            <li>
              <strong className="text-ink">Combo:</strong> One delivered unit with a finished
              office on one side and lockable dry storage on the other.
            </li>
          </ul>
          <p className="mt-6 text-ink text-lg max-w-3xl leading-relaxed">
            Our 40&apos; units are built from high cube containers. Our 20&apos; units are standard
            height.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-6">
            Why a Container Office Instead of an Office Trailer
          </h2>
          <p className="text-lg text-ink mb-6 max-w-3xl leading-relaxed">
            <Link
              href="/resources/container-office-vs-office-trailer"
              className="font-bold text-accent underline hover:text-accent"
            >
              Container office vs mobile office trailer
            </Link>{" "}
            — a fair comparison for Gulf South jobsites.
          </p>
          <ul className="list-disc pl-6 space-y-3 text-lg text-ink max-w-3xl">
            <li>Sits at ground level: no trailer stairs, blocking or skirting.</li>
            <li>Steel walls, a steel man door with keyed lock, and steel security bars on the windows.</li>
            <li>2-inch closed-cell spray foam and a mini-split sized for Gulf South heat and humidity.</li>
            <li>Moisture-resistant PVC walls and ceilings that are easy to clean.</li>
            <li>
              Operational cargo doors for moving in furniture and equipment.{" "}
              <Link
                href="/resources/container-condensation"
                className="font-bold text-accent underline hover:text-accent"
              >
                Read about stopping container condensation
              </Link>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-6">How Buying Works</h2>
          <ol className="list-decimal pl-6 space-y-3 text-lg text-ink max-w-3xl">
            <li>
              Pick a unit on our{" "}
              <Link href="/shop" className="font-bold text-accent underline">
                shop page
              </Link>{" "}
              or call {PHONE_DISPLAY}.
            </li>
            <li>
              Tell us your delivery address so we can quote freight. Freight is quoted by distance
              and site access.
            </li>
            <li>Payment in full before delivery. We don&apos;t offer financing.</li>
            <li>
              {LEAD_TIME_ANSWER}
            </li>
            <li>
              We coordinate a third-party tilt-bed carrier to set the unit on your site.{" "}
              <Link href="/delivery" className="font-bold text-accent underline">
                Delivery details
              </Link>{" "}
              and{" "}
              <Link
                href="/resources/site-prep-delivery"
                className="font-bold text-accent underline"
              >
                site prep guide
              </Link>
              .
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-6">Delivery and Site Prep</h2>
          <ul className="list-disc pl-6 space-y-3 text-lg text-ink max-w-3xl">
            <li>
              We coordinate delivery across the continental U.S. Freight is paid directly to the
              third-party trucking company.
            </li>
            <li>
              You need a relatively flat, firm surface: compacted dirt, gravel, shell, asphalt or
              concrete.
            </li>
            <li>
              Plan for about 60 feet of straight clearance for a 20&apos; and about 100 to 120 feet
              for a 40&apos;, with no low power lines or branches over the drop zone.
            </li>
            <li>Check with your local parish or city about permits before delivery.</li>
          </ul>
        </section>

        <RecentProjectsStrip />

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-4">Need Something Custom?</h2>
          <p className="text-lg text-ink max-w-3xl leading-relaxed">
            Need an extra window, a different door placement, a half bath or an electrical upgrade?
            We modify our standard units and give you a firm quote.{" "}
            <Link href="/custom-builds" className="font-bold text-accent underline">
              Learn about custom builds
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-4">Where We Deliver</h2>
          <p className="text-lg text-ink max-w-3xl mb-6 leading-relaxed">
            Built in Covington and delivered across Louisiana, Mississippi, Texas, Alabama and
            Florida.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {CONTAINER_OFFICES_LOCATION_LINKS.map((loc) => (
              <li key={loc.slug}>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="block rounded border border-edge bg-white px-4 py-3 text-sm font-bold text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  {loc.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-lg text-ink">
            <Link href="/locations" className="font-bold text-accent underline">
              See all service areas
            </Link>
          </p>
          <p className="mt-6 text-lg text-ink max-w-3xl leading-relaxed">
            Need a rental instead? Rentals are available through our partner Big Rentals. Call{" "}
            {PHONE_DISPLAY}.{" "}
            <Link href="/rentals" className="font-bold text-accent underline">
              Rentals info
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-8">Container Office FAQ</h2>
          <dl className="space-y-8 max-w-3xl">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="text-lg font-extrabold text-ink">{faq.question}</dt>
                <dd className="mt-2 text-ink text-lg leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="surface-dark rounded p-10 md:p-14 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-ink mb-4">
            Ready to get a container office on your site?
          </h2>
          <p className="text-subtle text-lg mb-8">
            Call {PHONE_DISPLAY} or request a quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={PHONE_TEL}
              className="btn-primary inline-flex items-center justify-center px-8 py-4"
            >
              Call {PHONE_DISPLAY}
            </a>
            <Link
              href="/contact"
              className="btn-secondary inline-flex items-center justify-center px-8 py-4"
            >
              Request a quote
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}