import React from 'react';
import Link from 'next/link';
import { HardHat, FileText, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { pageOpenGraph } from '@/lib/pageOpenGraph';
import ScsImage from '@/components/ScsImage';

export const metadata = {
  title: 'Container Office Rentals | Southern Container Solutions',
  description:
    'Rent secure steel shipping container offices for Gulf South jobsites. Southern Container Solutions partners with Big Rentals for short- and long-term fleet options.',
  alternates: {
    canonical: "/rentals",
  },
  openGraph: pageOpenGraph('/rentals'),
};

export default function RentalsPage() {
  return (
    <div className="min-h-screen bg-bone">
      {/* Hero Section */}
      <div className="bg-concrete py-20 md:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-edge text-accent font-bold text-sm mb-8">
            <ShieldCheck className="w-4 h-4"/> Fleet Managed by Big Rentals
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-ink tracking-tight mb-6 leading-tight">
            Heavy-Duty{" "}
            <span>Mobile Offices</span>
            {" "}&{" "}
            Portable Buildings
          </h1>
          <p className="text-xl text-subtle font-medium max-w-3xl mx-auto mb-10 leading-relaxed">
            Stop renting flimsy wooden trailers that get broken into. Our Corten steel containerized offices provide vault-like security for commercial jobsites across the South.
          </p>
          <a href="https://big.rentbigger.com/covington-la/mobile-offices?sortBy=relevance&sortDirection=desc&categoryIds=4&pageSize=30&keyword=&locationIds=1" target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center px-8 py-4 text-lg transition-all">
            View Live Rental Inventory <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </div>

      {/* Procurement / B2B Section */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 -mt-12 relative z-20">
        <div className="bg-white border border-edge rounded p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="w-full md:w-1/3 relative aspect-[4/3] rounded overflow-hidden bg-concrete">
            <ScsImage
              src="/City-Pages-Pics/Houma-Delivery-1.webp"
              alt="Two finished steel container offices delivered on a tilt-bed trailer in Houma, Louisiana"
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              priority
              className="object-cover object-[center_55%]"
            />
          </div>
          <div className="w-full md:w-2/3 text-center md:text-left">
            <h2 className="text-2xl font-extrabold text-ink mb-4">Seamless Commercial Procurement</h2>
            <p className="text-lg text-subtle leading-relaxed mb-6">
              We know how industrial site logistics work. We bypass the corporate red tape you get with massive rental chains so you can get your command center on the dirt quickly when inventory allows.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <li className="flex items-center text-ink font-bold"><ShieldCheck className="w-5 h-5 text-accent mr-2" /> Purchase Orders (POs) Accepted</li>
              <li className="flex items-center text-ink font-bold"><FileText className="w-5 h-5 text-accent mr-2" /> Net-30 Billing for Approved Accounts</li>
              <li className="flex items-center text-ink font-bold"><Truck className="w-5 h-5 text-accent mr-2" /> Rapid Heavy-Duty Delivery</li>
              <li className="flex items-center text-ink font-bold"><HardHat className="w-5 h-5 text-accent mr-2" /> Ground-level entry — no trailer stairs</li>
            </ul>
          </div>
        </div>
      </div>

      {/* SEO Internal Link Funnel */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16">
        <div className="surface-dark rounded p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-edge">
          <div>
            <div className="text-accent font-bold text-xs uppercase tracking-widest mb-2">Related Expert Guide</div>
            <h3 className="text-xl font-extrabold text-ink">Why Mega-Projects Choose Container Command Centers</h3>
          </div>
          <Link href="/resources/industrial-jobsite-offices" className="btn-secondary whitespace-nowrap px-6 py-3 transition-colors flex items-center">
            Read Full Specs <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
