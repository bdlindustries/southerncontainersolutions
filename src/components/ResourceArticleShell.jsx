import Link from "next/link";
import { ArrowLeft, PackageOpen } from "lucide-react";
import { buildFaqPageJsonLd } from "@/lib/faqJsonLd";
import {
  buildResourceArticleBreadcrumbJsonLd,
  buildResourceArticleJsonLd,
} from "@/lib/resourceArticleJsonLd";
import {
  formatResourceLastUpdated,
  resourceArticleDateModified,
} from "@/lib/resourceArticleLastMod";

export default function ResourceArticleShell({
  article,
  faqs,
  articleImages,
  children,
}) {
  const breadcrumb = buildResourceArticleBreadcrumbJsonLd(article);
  const articleLd = buildResourceArticleJsonLd(article, articleImages ?? []);
  const faqLd = faqs?.length ? buildFaqPageJsonLd(faqs) : null;
  const lastUpdated = formatResourceLastUpdated(resourceArticleDateModified(article.slug));

  return (
    <div className="min-h-screen bg-bone">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}

      <div className="bg-concrete py-16 md:py-24 border-b-4 border-accent">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <Link
            className="inline-flex items-center text-accent hover:text-accent font-bold text-sm mb-8 transition-colors"
            href="/resources"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Resources
          </Link>
          <h1 className="text-3xl md:text-5xl font-extrabold text-ink leading-tight mb-6">
            {article.h1}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-subtle text-sm font-medium border-t border-edge pt-6">
            <div className="flex items-center gap-2">
              <PackageOpen className="w-5 h-5 text-accent" />
              <span>Southern Container Solutions</span>
            </div>
            <span aria-hidden="true">•</span>
            <span>{article.readMinutes} min read</span>
            <span aria-hidden="true">•</span>
            <span>Last updated {lastUpdated}</span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16">{children}</div>
    </div>
  );
}

export function ResourceArticleFaqSection({ faqs, heading = "Frequently Asked Questions" }) {
  if (!faqs?.length) return null;

  return (
    <section className="mt-16 bg-white rounded border border-edge p-8 md:p-10">
      <h2 className="text-2xl font-extrabold text-ink mb-6">{heading}</h2>
      <div className="divide-y divide-edge border border-edge rounded overflow-hidden">
        {faqs.map((faq) => (
          <details key={faq.question} className="group bg-bone open:bg-white">
            <summary className="cursor-pointer list-none px-6 py-4 font-bold text-ink hover:text-accent transition-colors flex items-center justify-between gap-4">
              <span>{faq.question}</span>
              <span className="text-accent text-xl leading-none group-open:rotate-45 transition-transform">
                +
              </span>
            </summary>
            <div className="px-6 pb-5 text-ink leading-relaxed">{faq.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ResourceArticleCta({ title, body, primaryHref, primaryLabel, secondaryHref, secondaryLabel }) {
  return (
    <div className="surface-dark rounded p-8 text-center not-prose mt-12">
      <h2 className="text-2xl font-extrabold text-ink mb-4">{title}</h2>
      <p className="text-subtle mb-8">{body}</p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Link
          className="btn-primary px-8 py-4 transition-colors"
          href={primaryHref}
        >
          {primaryLabel}
        </Link>
        {secondaryHref ? (
          <Link
            className="btn-secondary px-8 py-4 transition-colors"
            href={secondaryHref}
          >
            {secondaryLabel}
          </Link>
        ) : null}
      </div>
    </div>
  );
}