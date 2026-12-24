import Link from "next/link";
import { ChevronRight, Phone } from "lucide-react";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import ScsImage, { SCS_IMAGE_SIZES_CARD } from "@/components/ScsImage";
import { getProductPathSlug, listingImageUrls } from "@/lib/data";
import { getLiveInventory } from "@/lib/firebase";
import { buildClimateStorageComparisonRows } from "@/lib/climateStorageComparison";
import { buildClimateStorageFaqs } from "@/lib/climateStorageFaqs";
import {
  buildClimateStorageBreadcrumbJsonLd,
  buildClimateStorageFaqJsonLd,
  buildClimateStorageItemListJsonLd,
} from "@/lib/climateStorageJsonLd";
import { buildClimateStoragePageMetadata } from "@/lib/climateStorageMetadata";
import { climateStorageForPage } from "@/lib/climateStorageProducts";
import { PHONE_DISPLAY as PHONE, PHONE_TEL } from "@/lib/phone";
import { LEAD_TIME_ANSWER } from "@/lib/siteMessages";


export async function generateMetadata() {
  const inventory = await getLiveInventory();
  return buildClimateStoragePageMetadata(climateStorageForPage(inventory));
}

export default async function ClimateStoragePage() {
  const inventory = await getLiveInventory();
  const products = climateStorageForPage(inventory);
  const comparison = buildClimateStorageComparisonRows(products);
  const faqs = buildClimateStorageFaqs(products);
  const combo = inventory.find((p) => p.id === "scs-40-combo");

  return (
    <div className="min-h-screen bg-bone">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildClimateStorageBreadcrumbJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildClimateStorageItemListJsonLd(products)) }}
      />
      {buildClimateStorageFaqJsonLd(faqs) ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildClimateStorageFaqJsonLd(faqs)),
          }}
        />
      ) : null}

      <header className="bg-concrete py-16 md:py-24 border-b-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-6">
            Climate-Controlled Storage Containers
          </h1>
          <p className="max-w-3xl text-lg text-subtle leading-relaxed font-medium">
            Louisiana heat and humidity are hard on anything stored in a bare steel box. Our
            climate-controlled storage containers are insulated with 2-inch spray foam and conditioned
            with an LG mini-split heat pump, so what&apos;s inside stays dry and stable. We build
            them in Covington, LA, publish the price, and show units by appointment only.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20 space-y-20">
        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-8">Models and Prices</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {products.map((product, index) => {
              const imgUrl = listingImageUrls(product)[0];
              const isTwenty = product.id === "scs-20-climate-storage" || product.id === "T9zMYdawbuAyL4Lh9Mq1";
              const note =
                product.imageGalleryNote ||
                (isTwenty
                  ? "Photo shows the 40' unit. The 20' is half the length and standard height."
                  : "");
              return (
                <div
                  key={product.id}
                  className="bg-white rounded border border-edge overflow-hidden flex flex-col"
                >
                  <figure className="m-4">
                  <div className="relative aspect-[4/3] bg-concrete rounded overflow-hidden">
                    <AvailabilityBadge availability={product.availability} className="absolute top-4 left-4 z-20" />
                    {imgUrl ? (
                      <ScsImage
                        src={imgUrl}
                        alt={product.title}
                        fill
                        sizes={SCS_IMAGE_SIZES_CARD}
                        priority={index === 0}
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-subtle font-bold">
                        Photo coming soon
                      </div>
                    )}
                  </div>
                  {note ? (
                    <figcaption className="mt-2 text-xs text-subtle italic">{note}</figcaption>
                  ) : null}
                  </figure>
                  <div className="px-6 pb-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-extrabold text-ink">{product.title}</h3>
                    <p className="font-display text-3xl font-extrabold text-accent mt-2">
                      {product.priceStr}{" "}
                      <span className="text-sm text-subtle font-bold">+ freight</span>
                    </p>
                    <Link
                      href={`/shop/${getProductPathSlug(product)}`}
                      className="btn-secondary mt-6 inline-flex items-center justify-center gap-2 py-4 text-sm"
                    >
                      View specs <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-6">What&apos;s Included</h2>
          <div className="overflow-x-auto rounded border border-edge bg-white">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-concrete text-ink">
                <tr>
                  <th className="px-4 py-3 font-extrabold">Feature</th>
                  <th className="px-4 py-3 font-extrabold">20&apos; Climate Storage</th>
                  <th className="px-4 py-3 font-extrabold">40&apos; Climate Storage</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-t border-edge">
                    <th className="px-4 py-3 font-bold text-ink">{row.label}</th>
                    <td className="px-4 py-3 text-ink">{row.col20}</td>
                    <td className="px-4 py-3 text-ink">{row.col40}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-4">What People Store in Them</h2>
          <ul className="list-disc pl-6 space-y-2 text-lg text-ink max-w-3xl">
            <li>Business inventory and records</li>
            <li>Tools and equipment that shouldn&apos;t sit in humidity</li>
            <li>Seasonal stock</li>
            <li>Supplies on long jobs</li>
          </ul>
          <p className="mt-6 text-lg text-ink">
            Not sure it fits your use? Call {PHONE}.
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-4">
            Climate Storage vs a Bare Container
          </h2>
          <p className="text-lg text-ink max-w-3xl leading-relaxed">
            Bare steel heats up and sweats in Louisiana humidity, while spray foam and a mini-split
            control temperature and condensation.{" "}
            <Link
              href="/resources/container-condensation"
              className="font-bold text-accent underline"
            >
              Learn how we control condensation
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-4">Need an Office Too?</h2>
          <p className="text-lg text-ink max-w-3xl">
            {combo ? (
              <>
                See our{" "}
                <Link
                  href={`/shop/${getProductPathSlug(combo)}`}
                  className="font-bold text-accent underline"
                >
                  40&apos; office and storage combo
                </Link>{" "}
                or compare finished offices on{" "}
              </>
            ) : (
              <>Compare finished offices on </>
            )}
            <Link href="/container-offices" className="font-bold text-accent underline">
              our container offices page
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-4">Buying and Delivery</h2>
          <ul className="list-disc pl-6 space-y-2 text-lg text-ink max-w-3xl">
            <li>Pick a unit from our shop listings.</li>
            <li>Freight is quoted by distance and site access and paid directly to the carrier.</li>
            <li>Paid in full before delivery. We don&apos;t offer financing.</li>
            <li>
              {LEAD_TIME_ANSWER}
            </li>
            <li>Delivery is by third-party tilt-bed truck.</li>
            <li>About 60 ft straight clearance for a 20&apos;, about 100 to 120 ft for a 40&apos;.</li>
            <li>Check with your parish or city about permits before delivery.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-extrabold text-ink mb-8">FAQ</h2>
          <dl className="space-y-8 max-w-3xl">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="text-lg font-extrabold text-ink">{faq.question}</dt>
                <dd className="mt-2 text-ink text-lg leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="surface-dark rounded p-10 text-center">
          <p className="text-ink text-xl font-extrabold mb-4">Call {PHONE} or browse shop pricing</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={PHONE_TEL}
              className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4"
            >
              <Phone className="w-5 h-5" /> Call {PHONE}
            </a>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center border border-edge text-ink px-8 py-4 rounded font-extrabold"
            >
              Shop inventory
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}