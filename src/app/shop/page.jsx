import Link from "next/link";
import { PackageOpen, ShieldCheck, Thermometer, BookOpen, ArrowRight } from "lucide-react";
import { getLiveInventory } from "@/lib/firebase";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import { SHOP_BUYER_GUIDE_PARAGRAPHS } from "@/lib/shopPageContent";
import { buildShopPageJsonLdGraph } from "@/lib/shopPageJsonLd";
import InventoryCard from "@/components/InventoryCard";
import { isOfficeCatalogProduct, officeProductsForPage } from "@/lib/officeProducts";
import { climateStorageForPage, isClimateStorageProduct } from "@/lib/climateStorageProducts";
import { PHONE_DISPLAY } from "@/lib/phone";

const SHOP_TITLE = "Container Office & Climate Storage Prices | Southern Container Solutions";
const SHOP_DESCRIPTION =
  `Published prices on 20' and 40' container offices, office/storage combo, and climate storage—built in Covington, LA. Freight quoted by distance. ${PHONE_DISPLAY}.`;

export const metadata = {
  title: SHOP_TITLE,
  description: SHOP_DESCRIPTION,
  alternates: {
    canonical: "/shop",
  },
  openGraph: pageOpenGraph("/shop", {
    title: SHOP_TITLE,
    description: SHOP_DESCRIPTION,
  }),
  twitter: {
    card: "summary_large_image",
    title: SHOP_TITLE,
    description: SHOP_DESCRIPTION,
  },
};

export default async function ShopPage() {
  const inventory = await getLiveInventory();
  const products = [
    ...officeProductsForPage(inventory),
    ...climateStorageForPage(inventory),
    ...inventory.filter((p) => !isOfficeCatalogProduct(p) && !isClimateStorageProduct(p)),
  ];
  return (
    <div className="min-h-screen bg-bone">
      <header className="bg-concrete border-b border-edge">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-8">
          <h1 className="text-3xl md:text-5xl font-extrabold text-ink leading-tight mb-2 md:mb-3">
            Container Office &amp; Climate Storage Inventory
          </h1>
          <p className="text-base md:text-lg text-subtle font-medium">
            Published prices on every unit. In-stock units ship fast; build-to-order typically 4–6 weeks.
          </p>
        </div>
      </header>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildShopPageJsonLdGraph(inventory)),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-6 md:pt-8 pb-16 md:pb-20">
        <section aria-label="Inventory" className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {products.map((product) => (
              <InventoryCard
                key={product.id}
                product={product}
                headingLevel={2}
                category={isClimateStorageProduct(product) ? "Climate Storage" : "Container Office"}
              />
            ))}
          </div>
        </section>

        <section className="mb-20">
          <p className="text-lg text-subtle font-medium max-w-3xl leading-relaxed">
            Published prices on every unit: finished offices, our office/storage combo, and climate-controlled storage containers.{" "}
            <Link href="/resources/container-office-cost" className="text-accent font-bold underline hover:text-accent">
              Container office cost guide
            </Link>{" "}
            explains what is in the price plus freight and site prep. Comparing sizes?{" "}
            <Link href="/container-offices" className="text-accent font-bold underline hover:text-accent">
              See our guide to shipping container offices
            </Link>
            . Need insulated storage?{" "}
            <Link
              href="/climate-controlled-storage-containers"
              className="text-accent font-bold underline hover:text-accent"
            >
              See climate-controlled storage containers
            </Link>
            .
          </p>
        </section>

        {/* B2B specs */}
        <section className="mb-20">
          <h2 className="text-3xl font-extrabold text-ink mb-4">Built for Commercial Procurement</h2>
          <p className="text-subtle text-lg max-w-3xl mb-10 leading-relaxed">
            Our mobile offices and portable office buildings are containerized offices, not flimsy modular wood trailers. Every unit is spec&apos;d for active construction and industrial operations across the Gulf South.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-edge rounded p-8">
              <div className="w-12 h-12 bg-concrete rounded flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-extrabold text-ink mb-3">Vault Like Security</h3>
              <p className="text-subtle leading-relaxed">
                Corten steel containerized offices with deadbolts and window security bars. A secure alternative to breakable modular wood jobsite trailers.
              </p>
            </div>
            <div className="bg-white border border-edge rounded p-8">
              <div className="w-12 h-12 bg-concrete rounded flex items-center justify-center mb-6">
                <Thermometer className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-extrabold text-ink mb-3">Climate-Controlled Interiors</h3>
              <p className="text-subtle leading-relaxed">
                Finished offices ship insulated with HVAC sized for Gulf South heat and humidity—so crews work in a stable interior instead of a bare steel box.
              </p>
            </div>
            <div className="bg-white border border-edge rounded p-8">
              <div className="w-12 h-12 bg-concrete rounded flex items-center justify-center mb-6">
                <PackageOpen className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-extrabold text-ink mb-3">Commercial Grade PVC</h3>
              <p className="text-subtle leading-relaxed">
                Moisture resistant commercial grade PVC paneling throughout. Professional finish that survives dirty jobsites and pressure washing.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-extrabold text-ink mb-6">Buying a Shipping Container Office</h2>
          <div className="max-w-3xl space-y-6 text-ink text-lg leading-relaxed">
            <p>
              Southern Container Solutions builds and sells{" "}
              <Link href="/container-offices" className="font-bold text-accent underline hover:text-accent">
                finished shipping container offices
              </Link>{" "}
              from our yard in Covington, Louisiana. Each office starts from a one-trip Corten steel
              container and is outfitted as a turnkey jobsite workspace—not a bare box. Standard office
              builds include insulated walls, HVAC, moisture-resistant interior panels, LED lighting, a
              jobsite electrical package, sliding windows with security bars, a steel man door, and
              operational cargo doors so crews can walk in at ground level without trailer stairs.
            </p>
            {SHOP_BUYER_GUIDE_PARAGRAPHS.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-extrabold text-ink mb-4">Questions before you buy?</h2>
          <p className="text-subtle text-lg max-w-3xl mb-6 leading-relaxed">
            Permits, site prep, lead times, and delivery clearance are answered on our dedicated FAQ page.
          </p>
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 bg-white border border-edge rounded px-6 py-4 font-extrabold text-ink hover:border-accent hover:text-accent transition-colors"
          >
            Read the buyer FAQ <ArrowRight className="w-5 h-5" />
          </Link>
        </section>

        {/* SEO internal link */}
        <section className="border-t border-edge pt-16">
          <h3 className="text-xs font-extrabold text-subtle uppercase tracking-widest mb-6">Related Expert Guide</h3>
          <Link
            href="/resources/container-condensation"
            className="group flex items-center justify-between bg-white border border-edge rounded p-6 md:p-8 hover:border-accent/40 transition-all"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 bg-concrete rounded flex items-center justify-center shrink-0 group-hover:bg-rust transition-colors">
                <BookOpen className="w-6 h-6 text-accent group-hover:text-bone transition-colors" />
              </div>
              <span className="text-lg md:text-xl font-extrabold text-ink group-hover:text-accent transition-colors">
                How We Permanently Stop Container Condensation
              </span>
            </div>
            <ArrowRight className="w-5 h-5 text-subtle group-hover:text-accent group-hover:translate-x-1 transition-all shrink-0 ml-4" />
          </Link>
        </section>
      </div>
    </div>
  );
}
