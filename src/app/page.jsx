import { Fragment } from "react";
import Link from "next/link";
import { ShoppingCart, ChevronRight, CalendarClock, Wrench, ExternalLink, MapPin } from "lucide-react";
import { GOOGLE_LISTING_URL } from "@/lib/googleListing";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import { getLiveInventory } from "@/lib/firebase";
import {
  buildHomeMetadataTitle,
  HOME_META_DESCRIPTION,
} from "@/lib/containerOfficesMetadata";
import { formatCatalogUsd, getMinOfficePrice, officeProductsForPage } from "@/lib/officeProducts";
import { climateStorageForPage } from "@/lib/climateStorageProducts";
import Image from "next/image";
import InventoryCard from "@/components/InventoryCard";
import RecentProjectsStrip from "@/components/RecentProjectsStrip";
import Testimonials from "@/components/Testimonials";
import { PROJECT_SLUGS } from "@/lib/projectsCatalog";

export const dynamic = 'force-dynamic';

const DELIVERY_AREAS = [
  { name: "Covington", href: "/locations/covington-la" },
  { name: "Mandeville", href: "/locations/mandeville-la" },
  { name: "Slidell", href: "/locations/slidell-la" },
  { name: "Hammond", href: "/locations/hammond-la" },
  { name: "New Orleans", href: "/locations/new-orleans-la" },
  { name: "Baton Rouge", href: "/locations/baton-rouge-la" },
  { name: "Houma", href: "/locations/houma-la" },
  { name: "Lake Charles", href: "/locations/lake-charles-la" },
  { name: "Beaumont", href: "/locations/beaumont-tx" },
  { name: "Mobile", href: "/locations/mobile-al" },
];

const STATE_HUBS = [
  { name: "Texas", href: "/locations/texas" },
  { name: "Mississippi", href: "/locations/mississippi" },
  { name: "Alabama", href: "/locations/alabama" },
  { name: "Florida", href: "/locations/florida" },
];

export async function generateMetadata() {
  const inventory = await getLiveInventory();
  const title = buildHomeMetadataTitle(getMinOfficePrice(inventory));
  return {
    title,
    description: HOME_META_DESCRIPTION,
    alternates: {
      canonical: "/",
    },
    openGraph: pageOpenGraph("/", {
      title,
      description: HOME_META_DESCRIPTION,
    }),
    twitter: {
      card: "summary_large_image",
      title,
      description: HOME_META_DESCRIPTION,
    },
  };
}

export default async function HomePage() {
  const inventory = await getLiveInventory();
  const inventoryGroups = [
    { heading: "Office Containers", products: officeProductsForPage(inventory) },
    { heading: "Climate-Controlled Storage", products: climateStorageForPage(inventory) },
  ];
  const startingPrice = formatCatalogUsd(getMinOfficePrice(inventory));

  return (
    <div className="animate-in fade-in duration-500">
      <header className="relative bg-bone overflow-hidden min-h-[85vh] flex flex-col lg:flex-row lg:items-stretch">
        <div className="relative z-10 flex flex-1 flex-col justify-center px-4 md:px-8 xl:px-12 py-14 lg:py-12 order-2 lg:order-1">
          <div className="max-w-3xl lg:max-w-xl xl:max-w-2xl mx-auto lg:mx-0 lg:ml-auto lg:mr-8 xl:mr-12">
            <div className="inline-flex items-center space-x-2 bg-white border border-edge text-subtle px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-rust animate-pulse"></span>
              <span>Commercial Grade. Built in Louisiana</span>
            </div>
            <h1 className="text-[clamp(2.5rem,1.75rem+2.75vw,4.25rem)] font-extrabold text-ink leading-[1.05] mb-6 tracking-tight">
              Container Offices{" "}
              <span>Built in Louisiana</span>
            </h1>
            <p className="text-xl md:text-2xl text-ink font-bold leading-snug mb-4 max-w-2xl">
              Finished 20&apos; and 40&apos; offices{startingPrice ? ` from ${startingPrice} + freight` : ""}. In stock and ready to ship.
            </p>
            <p className="text-lg text-subtle mb-8 max-w-2xl leading-relaxed font-medium">
              Shipping container offices for sale, climate-controlled and delivered to Gulf Coast jobsites, built for refinery turnarounds, plant expansions, and commercial construction.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 lg:gap-3">
              <Link href="/shop" className="btn-primary px-8 lg:px-6 py-4 text-lg lg:text-base whitespace-nowrap transition-all flex items-center justify-center">
                Shop Available Units <ShoppingCart className="ml-3 w-5 h-5" />
              </Link>
              <Link href="/custom-builds" className="btn-secondary px-8 lg:px-6 py-4 text-lg lg:text-base whitespace-nowrap transition-all flex items-center justify-center backdrop-blur-md">
                Request Custom Build
              </Link>
            </div>
          </div>
        </div>

        <div className="relative w-full lg:w-[54%] xl:w-[48%] min-h-[260px] sm:min-h-[340px] lg:min-h-[85vh] order-1 lg:order-2 shrink-0 bg-concrete">
          <Image
            src="/hero-office-storage-combo.png"
            alt="40-foot container office on a construction job site"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
            className="object-cover object-[center_46%]"
          />
        </div>
      </header>

      <section className="py-24 bg-concrete">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-extrabold text-ink mb-4">Featured Inventory</h2>
              <p className="text-subtle text-lg font-medium">Standard configurations ready for production.</p>
            </div>
            <Link href="/shop" className="hidden md:flex text-accent hover:text-accent font-bold items-center">
              View All <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>

          <div className="space-y-14">
            {inventoryGroups.map((group) =>
              group.products.length ? (
                <div key={group.heading}>
                  <h3 className="text-xs font-extrabold text-accent uppercase tracking-widest mb-5">
                    {group.heading}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {group.products.map((product) => (
                      <InventoryCard key={product.id} product={product} headingLevel={4} />
                    ))}
                  </div>
                </div>
              ) : null,
            )}
          </div>

          <p className="mt-12 text-center">
            <Link
              href="/container-offices"
              className="inline-flex items-center font-bold text-accent underline hover:text-accent"
            >
              Compare all models <ChevronRight className="w-4 h-4 ml-1" aria-hidden />
            </Link>
          </p>
        </div>
      </section>

      <div className="py-20 bg-bone">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-20">
          <div>
            <RecentProjectsStrip slugs={PROJECT_SLUGS} />
            <a
              href={GOOGLE_LISTING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-accent hover:text-accent"
            >
              See us on Google <ExternalLink className="w-4 h-4" aria-hidden />
            </a>
          </div>
          <Testimonials />
        </div>
      </div>

      {/* SEO SILO DISTRIBUTION SECTION */}
      <section className="py-24 surface-dark border-t border-edge">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-extrabold text-ink mb-6">Container Solutions for Every Build</h2>
            <p className="text-xl text-subtle font-medium leading-relaxed">
              Whether you need a purchased office, a temporary rental, or a custom engineered mobile workspace, we have the inventory and expertise to execute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-edge rounded p-8 transition-all group">
              <div className="w-14 h-14 bg-rust rounded flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                <CalendarClock className="w-7 h-7 text-bone" aria-hidden />
              </div>
              <h3 className="text-2xl font-extrabold text-ink mb-4">Commercial Rentals</h3>
              <p className="text-subtle mb-8 leading-relaxed font-medium">
                Container office rentals through our partner Big Rentals for Louisiana jobsites and long-term schedules across the Gulf South.
              </p>
              <Link href="/rentals" className="inline-flex items-center text-accent font-extrabold group-hover:text-accent transition-colors">
                Explore Rentals <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>

            <div className="border border-edge rounded p-8 transition-all group">
              <div className="w-14 h-14 bg-rust rounded flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                <Wrench className="w-7 h-7 text-bone" aria-hidden />
              </div>
              <h3 className="text-2xl font-extrabold text-ink mb-4">Custom Builds</h3>
              <p className="text-subtle mb-8 leading-relaxed font-medium">
                Work directly with our fabrication team to engineer a container modified exactly to your operational blueprints and specs.
              </p>
              <Link href="/custom-builds" className="inline-flex items-center text-ink font-extrabold group-hover:text-accent transition-colors">
                Start a Build <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="areas-heading" className="py-16 bg-concrete">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 id="areas-heading" className="text-3xl font-extrabold text-ink mb-8">
            Areas We Deliver
          </h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4">
            {DELIVERY_AREAS.map((area) => (
              <li key={area.href}>
                <Link
                  href={area.href}
                  className="inline-flex items-center gap-2 font-bold text-ink hover:text-accent transition-colors"
                >
                  <MapPin className="w-4 h-4 text-accent shrink-0" aria-hidden />
                  {area.name}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-subtle font-medium">
            Delivering across Louisiana,{" "}
            {STATE_HUBS.map((state) => (
              <Fragment key={state.href}>
                <Link href={state.href} className="font-bold text-ink underline hover:text-accent transition-colors">
                  {state.name}
                </Link>
                {state.name === "Florida" ? " " : ", "}
              </Fragment>
            ))}
            and the continental US.
          </p>
          <Link
            href="/locations"
            className="mt-3 inline-flex items-center font-bold text-accent underline hover:text-rust-hover"
          >
            See all service areas <span aria-hidden className="ml-1">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
