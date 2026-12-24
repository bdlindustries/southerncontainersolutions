import Link from "next/link";
import { ChevronRight, PackageOpen } from "lucide-react";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import { listingImageUrls, getProductPathSlug } from "@/lib/data";
import ScsImage, { SCS_IMAGE_SIZES_CARD } from "@/components/ScsImage";

function firstSentence(text) {
  const s = String(text || "").trim();
  const match = s.match(/^.+?(?:\.(?=\s|$)|\s[—–]\s)/);
  return (match ? match[0] : s).replace(/\s[—–]\s$/, ".").trim();
}

export default function InventoryCard({ product, headingLevel = 3, category }) {
  const Heading = `h${headingLevel}`;
  const imgUrl = listingImageUrls(product)[0];
  const href = `/shop/${getProductPathSlug(product)}`;
  const summary = firstSentence(product.description);

  return (
    <article className="bg-white rounded overflow-hidden border border-edge transition-all group flex flex-col">
      <div className="h-56 overflow-hidden relative bg-concrete">
        {imgUrl ? (
          <ScsImage
            src={imgUrl}
            alt={product.title}
            fill
            sizes={SCS_IMAGE_SIZES_CARD}
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-concrete">
            <PackageOpen className="w-12 h-12 text-subtle" />
          </div>
        )}
        <AvailabilityBadge availability={product.availability} className="absolute top-4 left-4 z-10" />
      </div>
      <div className="p-6 flex flex-col flex-1">
        {category ? (
          <span className="text-xs font-extrabold text-accent uppercase tracking-widest mb-1">{category}</span>
        ) : null}
        <Heading className="text-xl font-extrabold text-ink leading-snug">{product.title}</Heading>
        <p className="mt-2">
          <span className="font-display text-2xl font-extrabold text-accent">{product.priceStr}</span>{" "}
          <span className="text-xs text-subtle font-bold">+ freight</span>
        </p>
        <p className="text-subtle text-sm font-medium mt-3 mb-6 line-clamp-1" title={summary}>
          {summary}
        </p>
        <Link
          href={href}
          className="btn-secondary mt-auto w-full py-3.5 flex justify-center items-center"
        >
          View specs <ChevronRight className="w-4 h-4 ml-1" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
