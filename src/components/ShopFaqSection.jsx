import Link from "next/link";
import { SHOP_PAGE_FAQS } from "@/lib/shopPageContent";

export default function ShopFaqSection({ title = "Office Container Buyer FAQ" }) {
  return (
    <section className="mb-20">
      <h2 className="text-3xl font-extrabold text-ink mb-6">{title}</h2>
      <div className="max-w-3xl divide-y divide-edge border border-edge rounded overflow-hidden bg-white">
        {SHOP_PAGE_FAQS.map((faq) => (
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
      <p className="mt-6 text-subtle text-sm">
        Need delivery logistics? Read our{" "}
        <Link href="/resources/site-prep-delivery" className="font-bold text-accent hover:underline">
          site prep and delivery guide
        </Link>
        .
      </p>
    </section>
  );
}