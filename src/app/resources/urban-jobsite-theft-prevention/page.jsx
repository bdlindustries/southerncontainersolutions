import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Lock, PackageOpen } from 'lucide-react';
import { pageOpenGraph } from '@/lib/pageOpenGraph';
import ResourceOfficeCrossLink from '@/components/ResourceOfficeCrossLink';

export const metadata = {
  title: 'Urban Jobsite Theft Prevention: Secure Container Offices | Southern Container Solutions',
  description: 'How ground level steel container offices prevent jobsite theft on urban infill projects and zero lot line commercial builds in New Orleans, Houston, and Baton Rouge.',
  alternates: {
    canonical: '/resources/urban-jobsite-theft-prevention',
  },
  openGraph: pageOpenGraph('/resources/urban-jobsite-theft-prevention'),
};

export default function UrbanTheftPreventionArticle() {
  return (
    <div className="min-h-screen bg-bone">

      <div className="bg-concrete py-16 md:py-24 border-b-4 border-accent">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <Link className="inline-flex items-center text-accent hover:text-accent font-bold text-sm mb-8 transition-colors" href="/resources">
            <ArrowLeft className="w-4 h-4 mr-2"/> Back to Resources
          </Link>
          <h1 className="text-3xl md:text-5xl font-extrabold text-ink leading-tight mb-6">
            Preventing Jobsite Theft: Secure Container Offices for Urban Builds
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
          <h2>Preventing Jobsite Theft: Secure Container Offices for Urban Builds</h2>
          <p>
            Urban infill projects and zero lot line commercial builds present two massive challenges for project managers: extreme space constraints and overnight theft. Leaving thousands of dollars of tools copper wiring and surveying equipment inside a standard plywood trailer is a major liability in major metro areas.
          </p>
          <h3>Why Standard Trailers are Vulnerable</h3>
          <p>
            Most rental trailers feature thin aluminum doors cheap residential grade locks and easily shattered sliding windows. They offer zero resistance to a determined thief. Additionally, their sprawling stair and ramp footprints make them impossible to deploy on tight city lots or crowded asphalt staging zones.
          </p>
          <h3>Vault Like Security on a Ground Level Footprint</h3>
          <p>
            Our mobile offices are built from solid steel one trip shipping containers. They feature a heavy duty 36 inch steel man door equipped with a commercial deadbolt. Both sliding windows are protected by welded steel security bars. At the rear, the original heavy duty cargo doors remain fully operational allowing you to load oversized equipment and lock it down behind solid steel at the end of the shift.
          </p>
          <h3>Deployed in High Density Markets</h3>
          <p>
            Because our units sit flat on the pavement, we can drop them into incredibly tight spaces without requiring ramps. We supply secure infrastructure for urban developers in <Link href="/locations/new-orleans-la">New Orleans</Link>, tight commercial lots in <Link href="/locations/metairie-la">Metairie</Link>, riverfront builds in <Link href="/locations/baton-rouge-la">Baton Rouge</Link>, and massive commercial operations across <Link href="/locations/houston-tx">Houston</Link>. Protect your assets with a workspace built like a vault.
          </p>

          <hr className="my-12 border-edge" />

          <ResourceOfficeCrossLink />

          <div className="surface-dark rounded p-8 text-center not-prose">
            <div className="w-16 h-16 bg-rust rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-ink"/>
            </div>
            <h3 className="text-2xl font-extrabold text-ink mb-4">Need a Secure Office on a Tight Urban Lot?</h3>
            <p className="text-subtle mb-8">We deliver vault like container offices that sit flat on the ground without sprawling trailer ramps.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link className="btn-primary px-8 py-4 transition-colors" href="/shop">
                View Finished Inventory
              </Link>
              <Link className="btn-secondary px-8 py-4 transition-colors" href="/custom-builds">
                Start a Custom Build
              </Link>
            </div>
          </div>
        </article>

      </div>
    </div>
  );
}
