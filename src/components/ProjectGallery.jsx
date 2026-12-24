import ScsImage, { SCS_IMAGE_SIZES_GALLERY_MAIN } from "@/components/ScsImage";

export default function ProjectGallery({ images = [] }) {
  if (!images.length) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {images.map((image, index) => (
        <figure
          key={image.src}
          className="bg-white rounded border border-edge overflow-hidden"
        >
          <div className="relative w-full aspect-[4/3] bg-concrete">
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
            <figcaption className="px-4 py-3 text-sm font-medium text-subtle border-t border-edge">
              {image.caption}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}