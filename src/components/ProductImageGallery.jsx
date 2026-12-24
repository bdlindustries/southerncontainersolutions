"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, PackageOpen } from "lucide-react";
import ScsImage, {
  SCS_IMAGE_SIZES_GALLERY_MAIN,
  SCS_IMAGE_SIZES_THUMB,
  canOptimizeImageSrc,
} from "@/components/ScsImage";

export default function ProductImageGallery({ images = [], title = "Product", galleryNote = "" }) {
  const urls = images.filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!urls.length) {
    return (
      <div className="w-full aspect-[4/3] flex items-center justify-center bg-concrete rounded border border-edge">
        <PackageOpen className="w-16 h-16 text-subtle" />
      </div>
    );
  }

  const safeIndex = Math.min(activeIndex, urls.length - 1);
  const hasMultiple = urls.length > 1;
  const mainSrc = urls[safeIndex];

  const goTo = (index) => {
    if (index < 0) setActiveIndex(urls.length - 1);
    else if (index >= urls.length) setActiveIndex(0);
    else setActiveIndex(index);
  };

  const renderMainImage = () => {
    if (canOptimizeImageSrc(mainSrc)) {
      return (
        <div className="relative w-full aspect-[4/3]">
          <ScsImage
            src={mainSrc}
            alt={`${title}, photo ${safeIndex + 1} of ${urls.length}`}
            fill
            sizes={SCS_IMAGE_SIZES_GALLERY_MAIN}
            priority={safeIndex === 0}
            className="object-cover rounded border border-edge"
          />
        </div>
      );
    }
    return (
      <img
        src={mainSrc}
        alt={`${title}, photo ${safeIndex + 1} of ${urls.length}`}
        className="w-full h-auto rounded border border-edge"
        referrerPolicy="no-referrer"
      />
    );
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        {renderMainImage()}

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal/75 hover:bg-charcoal text-bone flex items-center justify-center transition-colors"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-charcoal/75 hover:bg-charcoal text-bone flex items-center justify-center transition-colors"
              aria-label="Next photo"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-3 right-3 bg-charcoal/75 text-bone text-xs font-bold px-2.5 py-1 rounded">
              {safeIndex + 1} / {urls.length}
            </div>
          </>
        )}
      </div>

      {galleryNote ? (
        <p className="text-xs text-subtle italic leading-relaxed">
          {galleryNote}
        </p>
      ) : null}

      {hasMultiple && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {urls.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative shrink-0 w-[120px] h-[120px] rounded overflow-hidden border-2 transition-all ${
                idx === safeIndex
                  ? "border-accent ring-2 ring-accent/30"
                  : "border-edge opacity-70 hover:opacity-100 hover:border-subtle"
              }`}
              aria-label={`View photo ${idx + 1}`}
              aria-current={idx === safeIndex ? "true" : undefined}
            >
              {canOptimizeImageSrc(src) ? (
                <ScsImage
                  src={src}
                  alt={`${title} thumbnail ${idx + 1}`}
                  width={120}
                  height={120}
                  sizes={SCS_IMAGE_SIZES_THUMB}
                  className="object-cover w-full h-full"
                />
              ) : (
                <img
                  src={src}
                  alt={`${title} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}