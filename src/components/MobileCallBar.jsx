import Link from "next/link";
import { Phone, PackageOpen } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";

export default function MobileCallBar() {
  return (
    <div className="mobile-call-bar md:hidden fixed inset-x-0 bottom-0 z-40 surface-dark border-t border-edge px-3 min-[360px]:px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] grid grid-cols-2 gap-2 min-[360px]:gap-3">
      <a
        href={PHONE_TEL}
        className="btn-primary flex items-center justify-center gap-2 px-1 py-3 text-xs min-[360px]:text-sm whitespace-nowrap transition-colors"
      >
        <Phone className="hidden min-[400px]:block w-4 h-4 shrink-0" aria-hidden />
        Call {PHONE_DISPLAY}
      </a>
      <Link
        href="/shop"
        className="btn-secondary flex items-center justify-center gap-2 px-1 py-3 text-xs min-[360px]:text-sm whitespace-nowrap transition-colors"
      >
        <PackageOpen className="hidden min-[360px]:block w-4 h-4 shrink-0 text-accent" aria-hidden />
        Shop Units
      </Link>
    </div>
  );
}
