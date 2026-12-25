import { ROOT_CITY_REDIRECTS } from "./src/lib/rootCityRedirects.ts";
import { LEGACY_SHOP_REDIRECTS } from "./src/lib/productSlugFixes.ts";
import { TIER3_LOCATION_REDIRECTS } from "./src/lib/tier3LocationConsolidation.ts";

function buildTier3LocationRedirects() {
  const rows = [];
  for (const { slug, destination } of TIER3_LOCATION_REDIRECTS) {
    for (const source of [
      `/locations/${slug}`,
      `/locations/${slug}.html`,
      `/service-areas/${slug}`,
      `/service-areas/${slug}.html`,
      `/${slug}`,
    ]) {
      rows.push({ source, destination, permanent: true });
    }
  }
  return rows;
}

// Mirrored in netlify.toml.
const LEGACY_ROOT_HTML_REDIRECTS = [
  ['/index.html', '/'],
  ['/about.html', '/about'],
  ['/contact.html', '/contact'],
  ['/shop.html', '/shop'],
  ['/rentals.html', '/rentals'],
  ['/resources.html', '/resources'],
  ['/faq.html', '/faq'],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
        pathname: "/v0/b/southern-container-solutions.firebasestorage.app/**",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
    ],
  },
  async redirects() {
  const rootCityRedirects = ROOT_CITY_REDIRECTS.map(({ source, destination }) => ({
    source,
    destination,
    permanent: true,
  }));

  const legacyShopRedirects = LEGACY_SHOP_REDIRECTS.map(({ source, destination }) => ({
    source,
    destination,
    permanent: true,
  }));

    return [
      ...buildTier3LocationRedirects(),
      ...rootCityRedirects,
      ...legacyShopRedirects,
      {
        source: '/favicon.ico',
        destination: '/brand/icon.png',
        statusCode: 301,
      },
      ...LEGACY_ROOT_HTML_REDIRECTS.map(([source, destination]) => ({
        source,
        destination,
        statusCode: 301,
      })),
      // www → apex (non-www), all paths
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.southerncontainersolutions.com',
          },
        ],
        destination: 'https://southerncontainersolutions.com/:path*',
        permanent: true,
      },

      // Legacy lead / info URLs → shop
      {
        source: '/home',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/rent-to-own',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/raw',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/raw/:path*',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/container-conversion-cost',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/shipping-container-tiny-homes',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/container-office-vs-shed',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/container-office-interior-options',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/how-container-conversions-are-built',
        destination: '/shop',
        permanent: true,
      },
      {
        source: '/shipping-container-office-uses',
        destination: '/shop',
        permanent: true,
      },

      // Legacy service-areas hub → locations hub
      {
        source: '/service-areas',
        destination: '/locations',
        permanent: true,
      },

      // Legacy /service-areas/:path* → clean /locations/:path*
      {
        source: '/service-areas/:path*',
        destination: '/locations/:path*',
        permanent: true,
      },

      // Legacy dotted slugs → canonical (single hop with .html rules below)
      {
        source: '/locations/st.-francisville-la',
        destination: '/locations/st-francisville-la',
        permanent: true,
      },
      {
        source: '/locations/bay-st.-louis-ms',
        destination: '/locations/bay-st-louis-ms',
        permanent: true,
      },

      // Legacy static .html location pages → canonical slugs (dots normalized)
      {
        source: '/locations/st.-francisville-la.html',
        destination: '/locations/st-francisville-la',
        permanent: true,
      },
      {
        source: '/locations/bay-st.-louis-ms.html',
        destination: '/locations/bay-st-louis-ms',
        permanent: true,
      },
      {
        source: '/locations/:path*.html',
        destination: '/locations/:path*',
        permanent: true,
      },
      {
        source: '/service-areas/:path*.html',
        destination: '/locations/:path*',
        permanent: true,
      },

    ];
  },
};

export default nextConfig;
