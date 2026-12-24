import { Mail, MapPin, Phone } from "lucide-react";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import DeliveryQuoteForm from "@/app/delivery/DeliveryQuoteForm";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";
import { LOCATION_LINE } from "@/lib/siteMessages";

const CONTACT_DESCRIPTION = `Call ${PHONE_DISPLAY} or email info@southerncontainersolutions.com. Request a quote for container offices, delivery, and custom builds.`;

export const metadata = {
  title: "Contact Southern Container Solutions | Covington, LA",
  description: CONTACT_DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: pageOpenGraph("/contact", {
    title: "Contact Southern Container Solutions | Covington, LA",
    description: CONTACT_DESCRIPTION,
  }),
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-bone py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <header className="mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink tracking-tight mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-subtle max-w-2xl leading-relaxed">
            Get a delivery quote, ask about inventory, or talk through a custom build. We respond to every form submission.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[24rem_minmax(0,1fr)] gap-10">
          <ContactInfo />

          <div className="bg-white p-8 md:p-10 rounded border border-edge">
            <DeliveryQuoteForm />
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactInfo() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded border border-edge p-6 lg:p-8">
        <h2 className="text-sm font-extrabold text-subtle uppercase tracking-widest mb-6">Direct</h2>
        <ul className="space-y-5 text-ink">
          <li className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <p>
              <span className="block text-xs font-bold text-subtle uppercase">Phone</span>
              <a href={PHONE_TEL} className="font-bold hover:text-accent">
                {PHONE_DISPLAY}
              </a>
            </p>
          </li>
          <li className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <p>
              <span className="block text-xs font-bold text-subtle uppercase">Email</span>
              <a
                href="mailto:info@southerncontainersolutions.com"
                className="text-sm font-bold md:whitespace-nowrap hover:text-accent"
              >
                info
                <wbr />
                @southerncontainersolutions.com
              </a>
            </p>
          </li>
          <li className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <p>
              <span className="block text-xs font-bold text-subtle uppercase">Location</span>
              <span className="font-bold">{LOCATION_LINE}</span>
            </p>
          </li>
        </ul>
      </div>
      <p className="text-sm text-subtle leading-relaxed">
        Prefer the phone? Call during business hours. For freight estimates, include your delivery address or ZIP in the form.
      </p>
    </div>
  );
}