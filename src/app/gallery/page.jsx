import Link from "next/link";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import { GALLERY_IMAGES } from "@/lib/galleryImages";
import ScsImage, { SCS_IMAGE_SIZES_CARD } from "@/components/ScsImage";

export const metadata = {
  title: "Build & Delivery Gallery | Southern Container Solutions",
  description:
    "Photos from real container office and climate storage deliveries across Louisiana and the Gulf South.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: pageOpenGraph("/gallery", {
    title: "Build & Delivery Gallery | Southern Container Solutions",
    description:
      "Photos from real container office and climate storage deliveries across Louisiana and the Gulf South.",
  }),
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-bone">
      <header className="bg-concrete py-16 md:py-20 border-b-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-4">
            Build &amp; Delivery Gallery
          </h1>
          <p className="text-lg text-subtle max-w-2xl leading-relaxed">
            Real jobsite photos from finished office and climate storage units we have built and
            delivered.{" "}
            <Link
              href="/projects"
              className="text-accent font-bold underline hover:text-accent"
            >
              Read the project write-ups →
            </Link>
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((image) => (
            <figure
              key={image.src}
              className="bg-white rounded border border-edge overflow-hidden"
            >
              <div className="relative w-full h-56 bg-concrete">
                <ScsImage
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={SCS_IMAGE_SIZES_CARD}
                  className="object-cover"
                />
              </div>
              {image.caption ? (
                <figcaption className="px-4 py-3 text-sm font-medium text-subtle border-t border-edge">
                  {image.projectSlug ? (
                    <Link
                      href={`/projects/${image.projectSlug}`}
                      className="hover:text-accent underline decoration-accent/50"
                    >
                      {image.caption}
                    </Link>
                  ) : (
                    image.caption
                  )}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}