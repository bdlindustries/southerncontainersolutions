import ScsImage, { SCS_IMAGE_SIZES_GALLERY_MAIN } from "@/components/ScsImage";

export default function ProjectGallery({ images = [] }) {
  if (!images.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {images.map((image, index) => (
        <figure
          key={image.src}
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
        >
          <div className="relative w-full aspect-[4/3] bg-slate-100">
            <ScsImage
              src={image.src}
              alt={image.alt}
              fill
              sizes={SCS_IMAGE_SIZES_GALLERY_MAIN}
              priority={index === 0}
              className="object-cover"
            />
          </div>
          {image.caption ? (
            <figcaption className="px-4 py-3 text-sm font-medium text-slate-600 border-t border-slate-100">
              {image.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}