import Link from "next/link";
import { ShoppingCart, ChevronRight, PackageOpen } from "lucide-react";
import { listingImageUrls, getProductPathSlug } from "@/lib/data";
import { getFeaturedInventory } from "@/lib/firebase";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import { getLiveInventory } from "@/lib/firebase";
import {
  buildHomeMetadataTitle,
  HOME_META_DESCRIPTION,
} from "@/lib/containerOfficesMetadata";
import { getMinOfficePrice } from "@/lib/officeProducts";
import ScsImage, { SCS_IMAGE_SIZES_CARD } from "@/components/ScsImage";

export const dynamic = 'force-dynamic';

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
  const featuredInventory = await getFeaturedInventory(2);

  return (
    <div className="animate-in fade-in duration-500">
      <header className="relative bg-slate-950 overflow-hidden min-h-[85vh] flex flex-col lg:flex-row lg:items-stretch">
        <div className="relative z-10 flex flex-1 flex-col justify-center px-4 md:px-8 xl:px-12 py-14 lg:py-24 order-2 lg:order-1">
          <div className="max-w-3xl lg:max-w-xl xl:max-w-2xl mx-auto lg:mx-0 lg:ml-auto lg:mr-8 xl:mr-12">
            <div className="inline-flex items-center space-x-2 bg-slate-900/80 border border-slate-700 backdrop-blur-sm text-slate-300 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
              <span>Commercial Grade. Built in Louisiana</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tight">
              Premium Shipping Container Offices & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Commercial Command Centers.</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed font-medium">
              Turnkey, climate-controlled containerized offices delivered to Gulf Coast industrial jobsites. See transparent pricing, buy direct, and deploy a heavy-duty workspace built for refinery turnarounds, plant expansions, and commercial construction.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/shop" className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-8 py-4 rounded font-black text-lg transition-all flex items-center justify-center hover:-translate-y-1">
                Shop Available Units <ShoppingCart className="ml-3 w-5 h-5" />
              </Link>
              <Link href="/custom-builds" className="bg-slate-900/50 hover:bg-slate-800 text-white border border-slate-600 px-8 py-4 rounded font-bold text-lg transition-all flex items-center justify-center backdrop-blur-md">
                Request Custom Build
              </Link>
            </div>
          </div>
        </div>

        <div className="relative w-full lg:w-[50%] xl:w-[48%] min-h-[260px] sm:min-h-[340px] lg:min-h-[85vh] order-1 lg:order-2 shrink-0 bg-slate-800">
          <ScsImage
            src="/hero-office-storage-combo.png"
            alt="40 foot container office and storage unit on a job site"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent to-slate-950 lg:bg-gradient-to-l lg:from-slate-950 lg:via-slate-950/25 lg:to-transparent"
            aria-hidden
          />
        </div>
      </header>

      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-slate-950 mb-4">
              Shipping Container Offices for Sale and Rent
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              Buy finished container offices with published pricing, or rent a ground-level office for shorter Gulf South projects. We build in Covington, Louisiana and deliver across Louisiana, Texas, Mississippi, and Alabama.
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            <li>
              <Link href="/container-offices" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Shipping container offices for sale
              </Link>
            </li>
            <li>
              <Link href="/locations/covington-la" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Covington, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/mandeville-la" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Mandeville, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/slidell-la" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Slidell, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/hammond-la" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Hammond, LA
              </Link>
            </li>
            <li>
              <Link href="/rentals" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container office rentals for jobsites
              </Link>
            </li>
            <li>
              <Link href="/locations/new-orleans-la" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in New Orleans, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/baton-rouge-la" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Baton Rouge, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/houma-la" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Houma, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/lake-charles-la" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Lake Charles, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/beaumont-tx" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Beaumont, TX
              </Link>
            </li>
            <li>
              <Link href="/locations/mobile-al" className="block rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 font-bold text-slate-900 hover:border-amber-400 hover:text-amber-700 transition-colors">
                Container offices in Mobile, AL
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black text-slate-950 mb-4">Featured Inventory</h2>
              <p className="text-slate-600 text-lg font-medium">Standard configurations ready for production.</p>
            </div>
            <Link href="/shop" className="hidden md:flex text-amber-600 hover:text-amber-700 font-bold items-center">
              View All <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredInventory.map(product => {
              const imgUrl = listingImageUrls(product)[0];
              return (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
                <div className="h-72 overflow-hidden relative bg-slate-100">
                  {imgUrl ? (
                    <ScsImage
                      src={imgUrl}
                      alt={product.title}
                      fill
                      sizes={SCS_IMAGE_SIZES_CARD}
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-200">
                      <PackageOpen className="w-12 h-12 text-slate-400" />
                    </div>
                  )}
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-black text-slate-950">{product.title}</h3>
                    <span className="text-2xl font-black text-amber-600">{product.priceStr}</span>
                  </div>
                  <p className="text-slate-600 mb-6 font-medium line-clamp-2">{product.description}</p>
                  <Link href={`/shop/${getProductPathSlug(product)}`} className="w-full bg-slate-100 hover:bg-slate-950 text-slate-900 hover:text-white py-4 rounded font-bold transition-colors flex justify-center items-center">
                    View Specifications
                  </Link>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEO SILO DISTRIBUTION SECTION */}
      <section className="py-24 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-black text-slate-950 mb-6">Container Solutions for Every Build</h2>
            <p className="text-xl text-slate-600 font-medium leading-relaxed">
              Whether you need a purchased office, a temporary rental, or a custom engineered mobile workspace, we have the inventory and expertise to execute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-8 hover:shadow-xl transition-all shadow-lg group">
              <div className="w-14 h-14 bg-amber-500 rounded-xl flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                <span className="text-slate-950 font-black text-xl">RNT</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-4">Commercial Rentals</h3>
              <p className="text-slate-400 mb-8 leading-relaxed font-medium">
                Container office rentals through our partner Big Rentals for Louisiana jobsites and long-term schedules across the Gulf South.
              </p>
              <Link href="/rentals" className="inline-flex items-center text-amber-500 font-black group-hover:text-amber-400 transition-colors">
                Explore Rentals <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 bg-slate-950 rounded-xl flex items-center justify-center mb-6 group-hover:-translate-y-1 transition-transform">
                <span className="text-amber-500 font-black text-xl">CST</span>
              </div>
              <h3 className="text-2xl font-black text-slate-950 mb-4">Custom Builds</h3>
              <p className="text-slate-600 mb-8 leading-relaxed font-medium">
                Work directly with our fabrication team to engineer a container modified exactly to your operational blueprints and specs.
              </p>
              <Link href="/custom-builds" className="inline-flex items-center text-slate-950 font-black group-hover:text-amber-600 transition-colors">
                Start a Build <ChevronRight className="w-5 h-5 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
