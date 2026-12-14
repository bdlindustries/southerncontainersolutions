import Image from "next/image";

/** Product card grids and list rows */
export const SCS_IMAGE_SIZES_CARD = "(max-width: 768px) 100vw, 33vw";

/** Product detail gallery main image */
export const SCS_IMAGE_SIZES_GALLERY_MAIN = "(max-width: 1024px) 100vw, 60vw";

/** Gallery thumbnails */
export const SCS_IMAGE_SIZES_THUMB = "120px";

export function canOptimizeImageSrc(src) {
  if (!src || typeof src !== "string") return false;
  if (src.startsWith("/")) return true;
  if (src.startsWith("https://firebasestorage.googleapis.com/")) return true;
  if (src.startsWith("https://storage.googleapis.com/")) return true;
  return false;
}

/**
 * next/image wrapper for local and Firebase product photos (WebP/AVIF via Next optimizer).
 */
export default function ScsImage({
  src,
  alt,
  width,
  height,
  fill = false,
  sizes,
  priority = false,
  className = "",
  unoptimized = false,
}) {
  if (!canOptimizeImageSrc(src)) {
    return null;
  }

  const shared = {
    src,
    alt: alt || "",
    sizes,
    priority,
    className,
    ...(unoptimized ? { unoptimized: true } : {}),
  };

  if (fill) {
    return <Image {...shared} fill />;
  }

  return (
    <Image
      {...shared}
      width={width ?? 1200}
      height={height ?? 900}
    />
  );
}