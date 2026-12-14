import Link from "next/link";
import { Zap, ChevronRight, Phone } from "lucide-react";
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

const PHONE_DISPLAY = "(985) 251-2316";
const PHONE_TEL = "tel:+19852512316";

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
    <div className="min-h-screen bg-slate-50">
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

      <header className="bg-slate-950 py-16 md:py-24 border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6 max-w-4xl">
            Shipping Container Offices for Sale
          </h1>
          <div className="max-w-3xl space-y-5 text-lg text-slate-300 leading-relaxed font-medium">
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
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-4 rounded-lg font-black transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </a>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-white hover:bg-slate-100 text-slate-950 px-8 py-4 rounded-lg font-black transition-colors"
            >
              See Prices &amp; Inventory
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20 space-y-20">
        <section>
          <h2 className="text-3xl font-black text-slate-950 mb-8">
            Container Office Models and Prices
          </h2>
          <div className="space-y-8">
            {officeProducts.map((product) => {
              const imgUrl = listingImageUrls(product)[0];
              const path = `/shop/${getProductPathSlug(product)}`;
              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col lg:flex-row"
                >
                  <div className="w-full lg:w-2/5 relative p-4 lg:p-6 bg-slate-100">
                    <div className="absolute top-6 left-6 z-20 bg-slate-950/90 text-white px-3 py-1.5 text-xs font-bold rounded flex items-center shadow-lg">
                      <Zap className="w-3 h-3 text-amber-400 mr-1.5 shrink-0" />
                      {product.availability}
                    </div>
                    {imgUrl ? (
                      <div className="relative w-full h-64 lg:h-full min-h-[16rem] rounded-xl overflow-hidden">
                        <ScsImage
                          src={imgUrl}
                          alt={product.title}
                          fill
                          sizes={SCS_IMAGE_SIZES_CARD}
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-full h-64 lg:min-h-[16rem] bg-slate-200 rounded-xl flex items-center justify-center text-slate-500 font-bold">
                        Photo coming soon
                      </div>
                    )}
                  </div>
                  <div className="w-full lg:w-3/5 p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-2xl font-black text-slate-950 mb-2">{product.title}</h3>
                      <p className="text-3xl font-black text-amber-600">
                        {product.priceStr}{" "}
                        <span className="text-sm text-slate-500 font-bold uppercase">+ Freight</span>
                      </p>
                      <p className="mt-4 text-slate-600 leading-relaxed">{product.description}</p>
                    </div>
                    <Link
                      href={path}
                      className="mt-6 inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-slate-800 text-white py-4 rounded-lg font-black text-sm transition-colors"
                    >
                      View specs and purchase <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-8 text-slate-700 text-lg leading-relaxed">
            Need climate-controlled storage without an office build-out? See our 20&apos; and
            40&apos; climate-controlled storage containers.{" "}
            <Link
              href={CLIMATE_STORAGE_LINK_TARGET}
              className="font-bold text-amber-700 underline hover:text-amber-800"
            >
              climate-controlled storage containers
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black text-slate-950 mb-6">
            What Comes Standard in Our Office Containers
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-950 text-white">
                <tr>
                  <th className="px-4 py-3 font-black">Feature</th>
                  <th className="px-4 py-3 font-black">20&apos; Office</th>
                  <th className="px-4 py-3 font-black">40&apos; Office</th>
                  <th className="px-4 py-3 font-black">40&apos; Office/Storage Combo</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label} className="border-t border-slate-100">
                    <th className="px-4 py-3 font-bold text-slate-950 align-top">{row.label}</th>
                    <td className="px-4 py-3 text-slate-700 align-top">{row.col20}</td>
                    <td className="px-4 py-3 text-slate-700 align-top">{row.col40}</td>
                    <td className="px-4 py-3 text-slate-700 align-top">{row.colCombo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-black text-slate-950 mb-6">Which Size Do You Need?</h2>
          <p className="text-lg text-slate-700 mb-6 max-w-3xl leading-relaxed">
            <Link
              href="/resources/20ft-vs-40ft-container-office"
              className="font-bold text-amber-700 underline hover:text-amber-800"
            >
              Read our 20 ft vs 40 ft container office guide
            </Link>{" "}
            for a side-by-side spec and price comparison from live shop data.
          </p>
          <ul className="space-y-4 text-lg text-slate-700 leading-relaxed max-w-3xl">
            <li>
              <strong className="text-slate-950">20&apos;:</strong> Fits tight laydown yards,
              utility corridors and remote pads where footprint matters. A good fit for a
              superintendent or a small crew.
            </li>
            <li>
              <strong className="text-slate-950">40&apos;:</strong> Room for multiple workstations,
              plan tables or a divided layout.
            </li>
            <li>
              <strong className="text-slate-950">Combo:</strong> One delivered unit with a finished
              office on one side and lockable dry storage on the other.
            </li>
          </ul>
          <p className="mt-6 text-slate-700 text-lg max-w-3xl leading-relaxed">
            Our 40&apos; units are built from high cube containers. Our 20&apos; units are standard
            height.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black text-slate-950 mb-6">
            Why a Container Office Instead of an Office Trailer
          </h2>
          <p className="text-lg text-slate-700 mb-6 max-w-3xl leading-relaxed">
            <Link
              href="/resources/container-office-vs-office-trailer"
              className="font-bold text-amber-700 underline hover:text-amber-800"
            >
              Container office vs mobile office trailer
            </Link>{" "}
            — a fair comparison for Gulf South jobsites.
          </p>
          <ul className="list-disc pl-6 space-y-3 text-lg text-slate-700 max-w-3xl">
            <li>Sits at ground level: no trailer stairs, blocking or skirting.</li>
            <li>Steel walls, a steel man door with keyed lock, and steel security bars on the windows.</li>
            <li>2-inch closed-cell spray foam and a mini-split sized for Gulf South heat and humidity.</li>
            <li>Moisture-resistant PVC walls and ceilings that are easy to clean.</li>
            <li>
              Operational cargo doors for moving in furniture and equipment.{" "}
              <Link
                href="/resources/container-condensation"
                className="font-bold text-amber-700 underline hover:text-amber-800"
              >
                Read about stopping container condensation
              </Link>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-black text-slate-950 mb-6">How Buying Works</h2>
          <ol className="list-decimal pl-6 space-y-3 text-lg text-slate-700 max-w-3xl">
            <li>
              Pick a unit on our{" "}
              <Link href="/shop" className="font-bold text-amber-700 underline">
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
              In-stock units are ready to ship. Custom builds typically take 4 to 6 weeks, often
              sooner.
            </li>
            <li>
              We coordinate a third-party tilt-bed carrier to set the unit on your site.{" "}
              <Link href="/delivery" className="font-bold text-amber-700 underline">
                Delivery details
              </Link>{" "}
              and{" "}
              <Link
                href="/resources/site-prep-delivery"
                className="font-bold text-amber-700 underline"
              >
                site prep guide
              </Link>
              .
            </li>
          </ol>
        </section>

        <section>
          <h2 className="text-3xl font-black text-slate-950 mb-6">Delivery and Site Prep</h2>
          <ul className="list-disc pl-6 space-y-3 text-lg text-slate-700 max-w-3xl">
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
          <h2 className="text-3xl font-black text-slate-950 mb-4">Need Something Custom?</h2>
          <p className="text-lg text-slate-700 max-w-3xl leading-relaxed">
            Need an extra window, a different door placement, a half bath or an electrical upgrade?
            We modify our standard units and give you a firm quote.{" "}
            <Link href="/custom-builds" className="font-bold text-amber-700 underline">
              Learn about custom builds
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black text-slate-950 mb-4">Where We Deliver</h2>
          <p className="text-lg text-slate-700 max-w-3xl mb-6 leading-relaxed">
            Built in Covington and delivered across Louisiana, Mississippi, Texas, Alabama and
            Florida.
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {CONTAINER_OFFICES_LOCATION_LINKS.map((loc) => (
              <li key={loc.slug}>
                <Link
                  href={`/locations/${loc.slug}`}
                  className="block rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-800 hover:border-amber-400 hover:text-amber-700 transition-colors"
                >
                  {loc.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-lg text-slate-700">
            <Link href="/locations" className="font-bold text-amber-700 underline">
              See all service areas
            </Link>
          </p>
          <p className="mt-6 text-lg text-slate-700 max-w-3xl leading-relaxed">
            Need a rental instead? Rentals are available through our partner Big Rentals. Call{" "}
            {PHONE_DISPLAY}.{" "}
            <Link href="/rentals" className="font-bold text-amber-700 underline">
              Rentals info
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-black text-slate-950 mb-8">Container Office FAQ</h2>
          <dl className="space-y-8 max-w-3xl">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="text-lg font-black text-slate-950">{faq.question}</dt>
                <dd className="mt-2 text-slate-700 text-lg leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-slate-950 rounded-2xl p-10 md:p-14 text-center">
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
            Ready to get a container office on your site?
          </h2>
          <p className="text-slate-300 text-lg mb-8">
            Call {PHONE_DISPLAY} or request a quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={PHONE_TEL}
              className="inline-flex items-center justify-center bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-4 rounded-lg font-black"
            >
              Call {PHONE_DISPLAY}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-slate-500 hover:border-white text-white px-8 py-4 rounded-lg font-black"
            >
              Request a quote
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}