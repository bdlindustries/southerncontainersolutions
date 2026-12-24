import { MapPin } from "lucide-react";
import LocationDirectory from "@/components/LocationDirectory";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import { DELIVERY_STATEMENT } from "@/lib/siteMessages";

export const metadata = {
  title: "Service Areas | Southern Container Solutions",
  description:
    "Container offices built in Covington, LA and delivered across the Gulf South and the continental US for construction, maritime, and petrochemical sites.",
  alternates: {
    canonical: "/locations",
  },
  openGraph: pageOpenGraph("/locations"),
};

export default function LocationsHubPage() {
  return (
    <div className="min-h-screen bg-bone animate-in fade-in duration-300">
      <header className="bg-concrete py-16 md:py-20 border-b-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="inline-flex items-center gap-2 bg-white border border-edge text-subtle px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            <MapPin className="w-4 h-4 text-accent" />
            <span>Gulf South Coverage</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-6">
            Service Areas
          </h1>
          <p className="text-lg md:text-xl text-subtle font-medium max-w-3xl leading-relaxed">
            Southern Container Solutions delivers heavy-duty, ground-level office containers to
            commercial construction, maritime, and petrochemical sites. {DELIVERY_STATEMENT}{" "}
            Select your market below for local delivery logistics, jobsite specs, and turnkey mobile
            office options.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-20">
        <LocationDirectory />
      </div>
    </div>
  );
}
