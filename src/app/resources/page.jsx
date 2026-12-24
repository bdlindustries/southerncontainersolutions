import React from 'react';
import Link from 'next/link';
import { pageOpenGraph } from '@/lib/pageOpenGraph';
import { PackageOpen, ArrowRight, Droplets, Map, ShieldCheck, HardHat, Lock, Shovel, DollarSign, Scale, Ruler } from 'lucide-react';

export const metadata = {
  title: 'Shipping Container Resources & Guides | Southern Container Solutions',
  description: 'Expert guides on shipping container offices, custom builds, delivery requirements, and insulation in the Gulf South.',
  alternates: {
    canonical: '/resources',
  },
  openGraph: pageOpenGraph('/resources'),
};

export default function ResourcesPage() {
  const articles = [
    {
      title: 'How Much Does a Container Office Cost in Louisiana? (2026)',
      description:
        'Real published prices for finished 20\' and 40\' container offices built in Covington, plus freight, site prep, power, and permits.',
      href: '/resources/container-office-cost',
      icon: DollarSign,
      category: 'Buying'
    },
    {
      title: 'Container Office vs Mobile Office Trailer',
      description:
        'Ground-level steel container offices vs rental trailers on Gulf South jobsites—setup, security, humidity, and when each format fits.',
      href: '/resources/container-office-vs-office-trailer',
      icon: Scale,
      category: 'Buying'
    },
    {
      title: '20 ft vs 40 ft Container Office',
      description:
        'Compare 20\' standard-height and 40\' high cube offices and our office/storage combo—windows, outlets, lighting, and price.',
      href: '/resources/20ft-vs-40ft-container-office',
      icon: Ruler,
      category: 'Buying'
    },
    {
      title: 'Stop Shipping Container Condensation: The Only Insulation Method That Works',
      description: 'Learn why shipping containers sweat, why fiberglass insulation fails in metal buildings, and how to permanently stop container rain.',
      href: '/resources/container-condensation',
      icon: Droplets,
      category: 'Build Specs'
    },
    {
      title: 'How to Prep Ground for Shipping Container Delivery',
      description: 'A step by step guide on foundation requirements (crushed concrete pads, railroad ties, gravel) and truck turning radiuses.',
      href: '/resources/site-prep-delivery',
      icon: Map,
      category: 'Logistics'
    },
    {
      title: 'Mega Project Jobsite Offices: Container Specs for Data Centers & Industrial Sites',
      description: 'Why mega projects in Texas and Louisiana are replacing modular trailers with secure, climate controlled shipping container command centers.',
      href: '/resources/industrial-jobsite-offices',
      icon: ShieldCheck,
      category: 'Industrial B2B'
    },
    {
      title: 'Why Standard Mobile Trailers Fail During Gulf Coast Refinery Turnarounds',
      description: 'How ground level steel container offices solve staging, power, and safety challenges on active petrochemical and refinery turnaround sites.',
      href: '/resources/petrochemical-turnaround-trailers',
      icon: HardHat,
      category: 'Industrial B2B'
    },
    {
      title: 'Preventing Jobsite Theft: Secure Container Offices for Urban Builds',
      description: 'Why urban infill and zero lot line projects need vault like steel container offices instead of vulnerable plywood trailers.',
      href: '/resources/urban-jobsite-theft-prevention',
      icon: Lock,
      category: 'Security'
    },
    {
      title: 'Managing Dust and Heat on Unpaved Heavy Civil Construction Sites',
      description: 'How moisture resistant PVC interiors and closed cell spray foam make container offices the best choice for dirt pad and civil jobsites.',
      href: '/resources/civil-dirt-work-offices',
      icon: Shovel,
      category: 'Logistics'
    }
  ];

  return (
    <div className="min-h-screen bg-bone py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="w-16 h-16 bg-concrete rounded flex items-center justify-center mx-auto mb-6 border border-edge">
            <PackageOpen className="w-8 h-8 text-accent"/>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-ink tracking-tight mb-6">Expert Resources</h1>
          <p className="text-xl text-subtle font-medium leading-relaxed">
            Practical guides from a Louisiana container builder.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => {
            const Icon = article.icon;
            return (
              <Link className="group bg-white border border-edge rounded p-8 transition-all flex flex-col h-full relative overflow-hidden" href={article.href} key={index}>
                <div className="mb-6 flex items-center justify-between relative z-10">
                  <div className="w-12 h-12 bg-concrete group-hover:bg-concrete rounded flex items-center justify-center transition-colors">
                    <Icon className="w-6 h-6 text-ink group-hover:text-accent"/>
                  </div>
                  <span className="text-xs font-bold text-subtle uppercase tracking-wider">{article.category}</span>
                </div>
                
                <h2 className="text-xl font-extrabold text-ink mb-4 group-hover:text-accent transition-colors relative z-10">
                  {article.title}
                </h2>
                
                <p className="text-subtle mb-8 flex-grow relative z-10 font-medium">
                  {article.description}
                </p>
                
                <div className="mt-auto flex items-center text-ink font-extrabold text-sm group-hover:text-accent transition-colors relative z-10">
                  Read Guide <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"/>
                </div>
                
                
                <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-concrete rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-0 blur-2xl"></div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
