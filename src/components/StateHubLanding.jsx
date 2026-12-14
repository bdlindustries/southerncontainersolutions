import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { normalizeLocationSlug } from "@/lib/locationSlugs";
import {
  getActiveCityAreasForState,
  getRedirectedCityNamesForHub,
  STATE_HUB_RENTAL_LINE,
} from "@/lib/stateHubConfig";
import { buildStateHubFaqs } from "@/lib/stateHubFaqs";
import { buildFaqPageJsonLd } from "@/lib/faqJsonLd";
import { absoluteUrl, SITE_URL } from "@/lib/siteUrl";
import LocationOfficeSummaryBlock from "@/components/LocationOfficeSummaryBlock";

export default function StateHubLanding({ hubSlug, stateName, stateCode, officeSummary }) {
  const cities = getActiveCityAreasForState(stateCode);
  const alsoDeliver = getRedirectedCityNamesForHub(hubSlug);
  const faqs = buildStateHubFaqs(stateName);
  const faqLd = buildFaqPageJsonLd(faqs);

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Service Areas",
        item: absoluteUrl("/locations"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: stateName,
        item: absoluteUrl(`/locations/${hubSlug}`),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}

      <header className="bg-slate-950 py-16 md:py-24 border-b-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="inline-flex items-center gap-2 bg-slate-900 border border-slate-700 text-slate-300 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-8">
            <MapPin className="w-4 h-4 text-amber-500" />
            <span>{stateName}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            Container Offices Delivered in {stateName}
          </h1>
          <p className="max-w-3xl text-lg text-slate-300 leading-relaxed font-medium">
            We build climate-controlled container offices in Covington, Louisiana, publish the
            price, and coordinate tilt-bed delivery to your {stateName} jobsite. Freight is quoted
            by distance from Covington. Units are ground-level—no trailer stairs to climb.{" "}
            {STATE_HUB_RENTAL_LINE}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/container-offices"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-6 py-3 rounded-lg font-black"
            >
              Container offices <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/climate-controlled-storage-containers"
              className="inline-flex items-center gap-2 border border-slate-600 text-white hover:border-amber-400 px-6 py-3 rounded-lg font-bold"
            >
              Climate storage
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 border border-slate-600 text-white hover:border-amber-400 px-6 py-3 rounded-lg font-bold"
            >
              Shop inventory
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 md:py-20 space-y-12">
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10">
          <h2 className="text-2xl font-black text-slate-950 mb-6">
            {stateName} city pages
          </h2>
          <ul className="grid sm:grid-cols-2 gap-2">
            {cities.map((area) => (
              <li key={area.slug}>
                <Link
                  href={`/locations/${normalizeLocationSlug(area.slug)}`}
                  className="block rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 font-bold text-slate-800 hover:border-amber-400 hover:text-amber-700"
                >
                  {area.city}, {area.state}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {alsoDeliver.length > 0 ? (
          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10">
            <h2 className="text-2xl font-black text-slate-950 mb-4">
              Cities we also deliver to
            </h2>
            <p className="text-slate-700 leading-relaxed">{alsoDeliver.join(", ")}</p>
          </section>
        ) : null}

        {officeSummary ? <LocationOfficeSummaryBlock summary={officeSummary} /> : null}

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10">
          <h2 className="text-2xl font-black text-slate-950 mb-6">Frequently asked questions</h2>
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
            {faqs.map((faq) => (
              <details key={faq.question} className="group bg-slate-50 open:bg-white">
                <summary className="cursor-pointer list-none px-6 py-4 font-bold text-slate-950 hover:text-amber-600 flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="text-amber-500 text-xl group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div className="px-6 pb-5 text-slate-700 leading-relaxed">{faq.answer}</div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}