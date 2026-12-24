import React from 'react';
import Link from 'next/link';
import { ArrowLeft, PackageOpen, Shovel } from 'lucide-react';
import { pageOpenGraph } from '@/lib/pageOpenGraph';
import ResourceOfficeCrossLink from '@/components/ResourceOfficeCrossLink';

export const metadata = {
  title: 'Civil Dirt Work Offices: Container Specs for Unpaved Jobsites | Southern Container Solutions',
  description: 'How moisture resistant PVC interiors and closed cell spray foam make container offices the best choice for heavy civil, distribution, and unpaved construction sites.',
  alternates: {
    canonical: '/resources/civil-dirt-work-offices',
  },
  openGraph: pageOpenGraph('/resources/civil-dirt-work-offices'),
};

export default function CivilDirtWorkOfficesArticle() {
  return (
    <div className="min-h-screen bg-bone">

      <div className="bg-concrete py-16 md:py-24 border-b-4 border-accent">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <Link className="inline-flex items-center text-accent hover:text-accent font-bold text-sm mb-8 transition-colors" href="/resources">
            <ArrowLeft className="w-4 h-4 mr-2"/> Back to Resources
          </Link>
          <h1 className="text-3xl md:text-5xl font-extrabold text-ink leading-tight mb-6">
            Managing Dust and Heat on Unpaved Heavy Civil Construction Sites
          </h1>
          <div className="flex items-center gap-4 text-subtle text-sm font-medium border-t border-edge pt-6">
            <div className="flex items-center gap-2">
              <PackageOpen className="w-5 h-5 text-accent"/>
              <span>Southern Container Solutions</span>
            </div>
            <span>•</span>
            <span>5 min read</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16">

        <article className="prose max-w-none">
          <h2>Managing Dust and Heat on Unpaved Heavy Civil Construction Sites</h2>
          <p>
            Heavy civil engineering projects distribution center builds and major infrastructure expansions share a common enemy: unpaved terrain. Managing a project in the middle of a massive dirt pad means dealing with relentless dust heavy mud and brutal summer heat.
          </p>
          <h3>The Maintenance Nightmare of Traditional Mobile Offices</h3>
          <p>
            When crews constantly track mud and dust into a standard office trailer, the residential grade drywall and cheap paneling quickly absorb the grime and moisture. The poorly insulated walls fail to hold the air conditioning causing the HVAC unit to run endlessly and burn out while your site managers sweat over their blueprints.
          </p>
          <h3>Built for the Dirt</h3>
          <p>
            Our commercial container offices are engineered for raw jobsite conditions. We finish the interiors with smooth moisture resistant PVC wall and ceiling panels. Instead of scrubbing drywall, your crew can easily wipe down or even pressure wash the interior. We utilize 2 inch closed cell spray foam insulation to create an impenetrable thermal break allowing the dedicated 12,000 BTU LG mini split to maintain perfect climate control regardless of the outside temperature.
          </p>
          <h3>Delivered to the Toughest Inland Projects</h3>
          <p>
            Our heavy duty tilt bed trucks deliver these units directly to unpaved sites without sinking off blocks. From heavy distribution builds in <Link href="/locations/hammond-la">Hammond</Link> and <Link href="/locations/shreveport-la">Shreveport</Link>, to major commercial expansions in <Link href="/locations/denham-springs-la">Denham Springs</Link> and <Link href="/locations/gonzales-la">Gonzales</Link>, we provide remote operations centers that thrive in the dirt.
          </p>

          <hr className="my-12 border-edge" />

          <ResourceOfficeCrossLink />

          <div className="surface-dark rounded p-8 text-center not-prose">
            <div className="w-16 h-16 bg-rust rounded-full flex items-center justify-center mx-auto mb-4">
              <Shovel className="w-8 h-8 text-ink"/>
            </div>
            <h3 className="text-2xl font-extrabold text-ink mb-4">Staging on an Unpaved Dirt Pad?</h3>
            <p className="text-subtle mb-8">We deliver climate controlled container offices built to handle dust, mud, and inland heat.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link className="btn-primary px-8 py-4 transition-colors" href="/shop">
                View Turn Key Offices
              </Link>
              <Link className="btn-secondary px-8 py-4 transition-colors" href="/rentals">
                View Commercial Rentals
              </Link>
            </div>
          </div>
        </article>

      </div>
    </div>
  );
}
