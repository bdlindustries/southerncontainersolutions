import { Zap } from "lucide-react";
import { availabilityBadgeText, isOutOfStock } from "@/lib/siteMessages";

/**
 * Stock badge for product cards and pages. Renders nothing for empty or
 * build-to-order availability, so only real stock states show a banner.
 */
export default function AvailabilityBadge({ availability, className = "" }) {
  const text = availabilityBadgeText(availability);
  if (!text) return null;
  const out = isOutOfStock(text);
  return (
    <div
      className={`${out ? "bg-charcoal text-bone" : "bg-rust text-bone"} px-3 py-1.5 text-xs font-bold rounded flex items-center ${className}`}
    >
      {out ? null : <Zap className="w-3 h-3 mr-1.5 shrink-0" aria-hidden />}
      {text}
    </div>
  );
}
