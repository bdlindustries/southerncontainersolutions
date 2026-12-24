import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import { SEED_INVENTORY, getProductPathSlug, listingImageUrls } from "@/lib/data";
import { getLiveInventory, getProductBySlug } from "@/lib/firebase";
import { getYoutubeEmbedUrl } from "@/lib/youtube";
import ProductPurchaseActions from "@/components/ProductPurchaseActions";
import ProductImageGallery from "@/components/ProductImageGallery";
import Testimonials from "@/components/Testimonials";
import { buildShopProductJsonLdGraph, productOpenGraphImages } from "@/lib/shopProductJsonLd";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import { PHONE_DISPLAY } from "@/lib/phone";
import { BUILD_TO_ORDER_LEAD_TIME, isBuildToOrder } from "@/lib/siteMessages";
import { LEGACY_SHOP_SLUG_BY_DOC_ID } from "@/lib/productSlugFixes";
import { isOfficeCatalogProduct } from "@/lib/officeProducts";
import {
  buildProductCanonicalPath,
  buildProductPageDescription,
  buildProductPageTitle,
} from "@/lib/productPageMetadata";
import {
  formatProductHeightLabel,
  resolveProductHeight,
} from "@/lib/productHeight";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Product Not Found' };
  
  const path = buildProductCanonicalPath(product);
  const ogImages = productOpenGraphImages(product);
  const pageTitle = buildProductPageTitle(product);
  const description = buildProductPageDescription(product);

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: pageOpenGraph(path, {
      title: pageTitle,
      description,
      ...(ogImages ? { images: ogImages } : {}),
    }),
    twitter: {
      card: ogImages ? "summary_large_image" : "summary",
      title: pageTitle,
      description,
      ...(ogImages ? { images: ogImages.map((img) => img.url) } : {}),
    },
  };
}

export async function generateStaticParams() {
  const inventory = await getLiveInventory();
  const source = inventory.length ? inventory : SEED_INVENTORY;
  const slugSet = new Set(source.map((product) => getProductPathSlug(product)));
  for (const mappedSlug of Object.values(LEGACY_SHOP_SLUG_BY_DOC_ID)) {
    slugSet.add(mappedSlug);
  }
  return [...slugSet].map((slug) => ({ slug }));
}

export const dynamicParams = true;

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  
  if (!product) notFound();

  const features = Array.isArray(product.listingFeatures) && product.listingFeatures.length > 0 
    ? product.listingFeatures 
    : product.features || [];

  const images = listingImageUrls(product);
  const youtubeEmbedUrl = getYoutubeEmbedUrl(product.youtubeUrl || product.videoUrl);
  const productJsonLd = buildShopProductJsonLdGraph(product);
  const heightLabel = formatProductHeightLabel(resolveProductHeight(product));

  return (
    <div className="min-h-screen bg-bone py-10 md:py-14">
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <Link href="/shop" className="flex items-center gap-2 text-subtle hover:text-accent font-bold mb-8 transition-colors group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          Back to catalog
        </Link>

        <div className="bg-white rounded border border-edge overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            
            <div className="lg:col-span-5 p-4 md:p-6 lg:p-8 bg-concrete border-b lg:border-b-0 lg:border-r border-edge">
              <AvailabilityBadge availability={product.availability} className="mb-4 w-fit" />
              <ProductImageGallery
                images={images}
                title={product.title}
                galleryNote={product.imageGalleryNote}
              />
              {youtubeEmbedUrl && (
                <div className="mt-4">
                  <p className="text-xs font-extrabold text-subtle uppercase tracking-widest mb-2">Video walkthrough</p>
                  <div className="aspect-video rounded overflow-hidden border border-edge bg-charcoal">
                    <iframe
                      src={youtubeEmbedUrl}
                      title={`${product.title} video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 p-6 md:p-10 flex flex-col">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <h1 className="text-3xl md:text-4xl font-extrabold text-ink leading-tight">{product.title}</h1>
                <div className="sm:text-right shrink-0">
                  <span className="font-display text-3xl md:text-4xl font-extrabold text-accent block">{product.priceStr}</span>{" "}
                  <span className="text-xs text-subtle font-bold">+ freight</span>
                </div>
              </div>

              <p className="text-subtle text-lg leading-relaxed mb-4 whitespace-pre-line">
                {product.listingDescription || product.description}
              </p>

              {isOfficeCatalogProduct(product) ? (
                <p className="mb-8">
                  <Link
                    href="/container-offices"
                    className="text-sm font-bold text-accent underline hover:text-accent"
                  >
                    Compare all container office models
                  </Link>
                </p>
              ) : null}

              {heightLabel ? (
                <p className="mb-6 text-sm font-medium text-ink">
                  <span className="font-extrabold text-ink uppercase tracking-wide text-xs">
                    Height:{" "}
                  </span>
                  {heightLabel}
                </p>
              ) : null}

              <h2 className="text-sm font-extrabold text-ink uppercase tracking-widest border-b border-edge pb-2 mb-4">
                Standard features
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm font-medium text-ink">
                    <CheckCircle2 className="w-4 h-4 text-accent mr-2 shrink-0 mt-0.5" />
                    <span className="whitespace-pre-line">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6 border-t border-edge">
                {isBuildToOrder(product.availability) && (
                  <p className="text-sm font-bold text-ink mb-2 leading-relaxed">
                    {BUILD_TO_ORDER_LEAD_TIME}
                  </p>
                )}
                <p className="text-sm text-subtle mb-4 leading-relaxed">
                  See this unit in person by appointment only. Call {PHONE_DISPLAY}.
                </p>
                <ProductPurchaseActions
                  product={{
                    id: product.id,
                    title: product.title,
                    priceStr: product.priceStr,
                  }}
                />
              </div>

            </div>
          </div>
        </div>

        <Testimonials variant="compact" className="mt-12 md:mt-16" />
      </div>
    </div>
  );
}
