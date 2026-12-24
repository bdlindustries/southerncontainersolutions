import { Inter, Montserrat } from 'next/font/google';
import Script from 'next/script';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MobileCallBar from '@/components/MobileCallBar';
import { getLocalBusinessSchema } from '@/lib/localBusinessSchema';
import { PHONE_DISPLAY } from '@/lib/phone';
import { SITE_URL } from '@/lib/siteUrl';
import { defaultOpenGraph, defaultTwitter } from '@/lib/defaultSocialMetadata';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const montserrat = Montserrat({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-montserrat' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Southern Container Solutions",
    template: "%s",
  },
  description:
    "Shipping container offices and modifications built in Covington, LA and delivered across the Gulf South and the continental US.",
  keywords: ["shipping container office", "container conversion", "mobile office", "Covington", "Mandeville", "Slidell", "Madisonville", "Hammond"],
  openGraph: defaultOpenGraph,
  twitter: defaultTwitter,
  icons: {
    icon: [{ url: "/brand/icon.png", type: "image/png", sizes: "512x512" }],
    shortcut: ["/brand/icon.png"],
    apple: [{ url: "/brand/icon.png", sizes: "512x512" }],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  const localSchema = getLocalBusinessSchema();

  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=AW-18133402943" 
          strategy="afterInteractive" 
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18133402943');
            gtag('config', 'G-6ZK38729KP');
            gtag('config', 'AW-18133402943/fsnfCJasoqYcEL-K18ZD', {
              'phone_conversion_number': '${PHONE_DISPLAY}'
            });
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
        />
      </head>
      <body className={`font-sans antialiased bg-bone text-charcoal flex flex-col min-h-screen pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0 selection:bg-rust selection:text-bone`}>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <MobileCallBar />
      </body>
    </html>
  );
}
