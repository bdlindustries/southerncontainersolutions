import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";
import { GOOGLE_LISTING_URL } from "@/lib/googleListing";
import SocialIcons from "@/components/SocialIcons";
import { DELIVERY_STATEMENT, LOCATION_LINE } from "@/lib/siteMessages";

export default function Footer() {
  const year = new Date().getFullYear();

  // TODO: Replace placeholder business hours with your published hours.
  const businessHours = "Mon–Fri, 8:00 AM – 5:00 PM CT";

  return (
    <footer className="surface-dark text-subtle border-t border-edge">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto] gap-12 lg:gap-8 xl:gap-12">
        <div className="col-span-1 lg:col-span-2">
          <div className="mb-6">
            <Image
              src="/brand/logo-horizontal-dark.png"
              alt="Southern Container Solutions"
              width={764}
              height={117}
              className="h-10 w-auto"
            />
          </div>
          <p className="text-sm max-w-sm mb-6 leading-relaxed">
            Premium container offices engineered for durability. {DELIVERY_STATEMENT}
          </p>
          <div className="flex items-start gap-3 text-sm mb-6">
            <Clock className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <div>
              <span className="block text-xs font-bold text-subtle uppercase tracking-wider mb-1">Hours</span>
              <span className="font-medium text-subtle">{businessHours}</span>
            </div>
          </div>
          <div>
            <a
              href={GOOGLE_LISTING_URL}
              className="inline-flex items-center gap-2 text-sm font-bold text-subtle hover:text-accent transition-colors"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Southern Container Solutions on Google"
            >
              <ExternalLink className="w-4 h-4" aria-hidden />
              Find us on Google
            </a>
          </div>
          <SocialIcons className="mt-5" />
        </div>

        <div>
          <h4 className="text-ink font-bold mb-6 uppercase tracking-wider text-sm">Navigation</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li>
              <Link href="/container-offices" className="hover:text-accent transition-colors">
                Container Offices
              </Link>
            </li>
            <li>
              <Link
                href="/climate-controlled-storage-containers"
                className="hover:text-accent transition-colors"
              >
                Climate Storage
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-accent transition-colors">
                Inventory
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-accent transition-colors">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-accent transition-colors">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-accent transition-colors">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/delivery" className="hover:text-accent transition-colors">
                Delivery Info
              </Link>
            </li>
            <li>
              <Link href="/locations" className="hover:text-accent transition-colors">
                Service Areas
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-ink font-bold mb-6 uppercase tracking-wider text-sm">Northshore</h4>
          <ul className="space-y-3 text-sm font-medium">
            <li>
              <Link href="/locations/covington-la" className="hover:text-accent transition-colors">
                Covington, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/mandeville-la" className="hover:text-accent transition-colors">
                Mandeville, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/slidell-la" className="hover:text-accent transition-colors">
                Slidell, LA
              </Link>
            </li>
            <li>
              <Link href="/locations/hammond-la" className="hover:text-accent transition-colors">
                Hammond, LA
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-ink font-bold mb-6 uppercase tracking-wider text-sm">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start">
              <MapPin className="w-5 h-5 mr-3 text-accent flex-shrink-0" />
              <span className="font-medium">{LOCATION_LINE}</span>
            </li>
            <li className="flex items-center font-medium">
              <Phone className="w-5 h-5 mr-3 text-accent" aria-hidden />
              <a href={PHONE_TEL} className="hover:text-accent transition-colors">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-center font-medium">
              <Mail className="w-5 h-5 mr-3 text-accent flex-shrink-0" aria-hidden />
              <a
                href="mailto:info@southerncontainersolutions.com"
                className="text-sm md:whitespace-nowrap hover:text-accent transition-colors"
              >
                info
                <wbr />
                @southerncontainersolutions.com
              </a>
            </li>
          </ul>
          <ul className="mt-6 space-y-2 text-xs font-medium text-subtle">
            <li>
              <Link href="/privacy" className="hover:text-accent transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-accent transition-colors">
                Terms of Use
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-edge py-6 text-center text-xs font-medium text-subtle">
        © {year} Southern Container Solutions
      </div>
    </footer>
  );
}
