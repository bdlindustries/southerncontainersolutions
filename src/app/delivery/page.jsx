import Image from "next/image";
import { AlertTriangle, ShieldCheck, Truck, Video } from "lucide-react";
import { getDeliveryPageSettings } from "@/lib/firebase";
import { getYoutubeEmbedUrl } from "@/lib/youtube";
import DeliveryQuoteForm from "./DeliveryQuoteForm";
import { TILT_BED_CLEARANCE_SUMMARY } from "@/lib/deliveryClearance";

export default async function DeliveryPage() {
  const settings = await getDeliveryPageSettings();
  const youtubeEmbedUrl = getYoutubeEmbedUrl(settings.youtubeUrl);

  return (
    <div className="min-h-screen bg-bone py-16 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16 items-center">
          <div>
            <h1 className="text-5xl font-extrabold text-ink mb-6 uppercase tracking-tight">Container Office Delivery</h1>
            <p className="text-subtle text-xl leading-relaxed mb-6">
              We ship containers anywhere in the continental United States. Delivery cost is paid directly to a third party trucking company. We coordinate everything on your behalf.
            </p>
            <div className="inline-flex items-center bg-concrete text-ink px-4 py-2 rounded font-bold">
              <ShieldCheck className="w-5 h-5 text-accent mr-2" /> No Markups. No Surprises.
            </div>
          </div>
          <div className="relative rounded overflow-hidden h-96 border border-edge">
            <Image
              src="/delivery-container-office.png"
              alt="40-foot shipping container office with barred windows and a steel door loaded on a delivery trailer"
              width={682}
              height={1024}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-ink font-bold flex items-center">
              <Truck className="w-5 h-5 mr-2 text-accent" /> Tilt bed delivery to your site
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 bg-white p-8 md:p-12 rounded border border-edge">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-extrabold text-ink mb-6 flex items-center">
              <AlertTriangle className="w-6 h-6 mr-2 text-accent" /> Site Requirements
            </h3>
            <ul className="space-y-6">
              <li className="flex flex-col">
                <span className="font-bold text-ink">1. Level Ground</span>
                <span className="text-subtle text-sm mt-1">Ground must be reasonably level to ensure doors open and close properly.</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-ink">2. Clearance Space</span>
                <span className="text-subtle text-sm mt-1">{TILT_BED_CLEARANCE_SUMMARY}</span>
              </li>
              <li className="flex flex-col">
                <span className="font-bold text-ink">3. Overhead Clearance</span>
                <span className="text-subtle text-sm mt-1">Ensure no low hanging power lines or tree branches obstruct the drop zone.</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 bg-white p-8 rounded border border-edge">
            <DeliveryQuoteForm />
          </div>
        </div>

        {youtubeEmbedUrl && (
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Video className="w-5 h-5 text-accent" />
              <h3 className="text-2xl font-extrabold text-ink uppercase tracking-tight">See How Delivery Works</h3>
            </div>
            <div className="aspect-video rounded overflow-hidden border border-edge bg-charcoal">
              <iframe
                src={youtubeEmbedUrl}
                title="Delivery walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
