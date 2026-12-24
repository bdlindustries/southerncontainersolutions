import { getProductPathSlug, listingImageUrls } from "@/lib/data";
import { SITE_URL, absoluteUrl } from "@/lib/siteUrl";
import { getYoutubeEmbedUrl, getYoutubeVideoId } from "@/lib/youtube";
import { SCHEMA_OPEN_QUESTIONS } from "@/lib/schemaOpenQuestions";

void SCHEMA_OPEN_QUESTIONS;

function parseProductPrice(product) {
  if (typeof product?.price === "number" && !Number.isNaN(product.price)) {
    return product.price;
  }
  const str = product?.priceStr || "";
  const normalized = String(str).replace(/[^\d.]/g, "");
  const value = parseFloat(normalized);
  return Number.isFinite(value) ? value : null;
}

export function availabilityToSchema(availability) {
  const text = String(availability || "").toLowerCase();
  if (/out[\s-]*of[\s-]*stock|sold[\s-]*out/.test(text)) {
    return "https://schema.org/OutOfStock";
  }
  if (text.includes("stock") || text.includes("ready to ship")) {
    return "https://schema.org/InStock";
  }
  if (text.includes("build to order") || (text.includes("build") && text.includes("order"))) {
    return "https://schema.org/MadeToOrder";
  }
  if (text.includes("order") || text.includes("lead")) {
    return "https://schema.org/PreOrder";
  }
  return "https://schema.org/InStock";
}

export function resolveProductImages(product) {
  return listingImageUrls(product)
    .map((url) => {
      if (url.startsWith("http://") || url.startsWith("https://")) {
        return url;
      }
      return absoluteUrl(url.startsWith("/") ? url : `/${url}`);
    })
    .filter(Boolean);
}

function plainDescription(product) {
  const raw = product?.listingDescription || product?.description || product?.title || "";
  return String(raw).replace(/\s+/g, " ").trim();
}

/** Open Graph / Twitter image metadata for a shop listing. */
export function productOpenGraphImages(product) {
  const urls = resolveProductImages(product);
  if (!urls.length) return undefined;
  return [
    {
      url: urls[0],
      alt: product?.title
        ? `${product.title}, Southern Container Solutions`
        : "Southern Container Solutions product",
    },
  ];
}

function buildProductBreadcrumbJsonLd(product, slug) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Shop",
        item: absoluteUrl("/shop"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: absoluteUrl(`/shop/${slug}`),
      },
    ],
  };
}

function buildVideoObjectJsonLd(product) {
  const videoUrl = product.youtubeUrl || product.videoUrl;
  const videoId = getYoutubeVideoId(videoUrl);
  const embedUrl = getYoutubeEmbedUrl(videoUrl);
  const uploadDate = product.videoUploadDate || product.youtubeUploadDate;
  if (!videoId || !embedUrl || !uploadDate) {
    return null;
  }

  const name = `${product.title} walkthrough`;
  const description = plainDescription(product);
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return {
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl,
    embedUrl,
    uploadDate,
  };
}

/** Product + BreadcrumbList (+ optional VideoObject) for /shop/[slug]. */
export function buildShopProductJsonLdGraph(product) {
  const price = parseProductPrice(product);
  if (price == null) return null;

  const slug = getProductPathSlug(product);
  const images = resolveProductImages(product);
  const pageUrl = absoluteUrl(`/shop/${slug}`);

  const productNode = {
    "@type": "Product",
    name: product.title,
    description: plainDescription(product),
    sku: slug,
    brand: {
      "@type": "Brand",
      name: "Southern Container Solutions",
    },
    url: pageUrl,
    offers: {
      "@type": "Offer",
      url: pageUrl,
      price: price.toFixed(2),
      priceCurrency: "USD",
      availability: availabilityToSchema(product.availability),
      seller: {
        "@id": `${SITE_URL}/#localbusiness`,
      },
    },
  };

  if (images.length === 1) {
    productNode.image = images[0];
  } else if (images.length > 1) {
    productNode.image = images;
  }

  const graph = [productNode, buildProductBreadcrumbJsonLd(product, slug)];
  const video = buildVideoObjectJsonLd(product);
  if (video) {
    graph.push(video);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** @deprecated use buildShopProductJsonLdGraph */
export function buildShopProductJsonLd(product) {
  return buildShopProductJsonLdGraph(product);
}