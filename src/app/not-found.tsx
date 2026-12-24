import Link from "next/link";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

export const metadata = {
  title: "Page Not Found | Southern Container Solutions",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="bg-bone">
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-20 md:py-28 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-ink tracking-tight mb-4">Page not found</h1>
        <p className="text-lg text-subtle leading-relaxed mb-10">
          The page you&apos;re looking for has moved or doesn&apos;t exist. Our container offices and storage units are a click away.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link href="/shop" className="btn-primary px-8 py-4 text-base flex items-center justify-center">
            Shop Inventory
          </Link>
          <Link href="/" className="btn-secondary px-8 py-4 text-base flex items-center justify-center">
            Back to home
          </Link>
        </div>
        <p className="text-subtle font-medium">
          Questions? Call{" "}
          <a href={PHONE_TEL} className="inline-flex items-center gap-1.5 font-bold text-accent hover:underline">
            <Phone className="w-4 h-4" aria-hidden />
            {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </div>
  );
}
