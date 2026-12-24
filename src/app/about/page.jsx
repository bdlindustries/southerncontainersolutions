import { HardHat, BookOpen } from "lucide-react";
import { pageOpenGraph } from "@/lib/pageOpenGraph";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/phone";
import ScsImage from "@/components/ScsImage";
import { LOCATION_LINE } from "@/lib/siteMessages";

export const metadata = {
  title: "About Southern Container Solutions | Covington, LA",
  description:
    "Meet Southern Container Solutions in Covington, LA. We build durable shipping container offices with upfront pricing and Gulf South delivery.",
  alternates: {
    canonical: "/about",
  },
  openGraph: pageOpenGraph("/about"),
};

const BUILD_STEPS = [
  {
    title: "One-trip container",
    body: "Each office starts from a one-trip Corten steel shipping container.",
  },
  {
    title: "Spray foam insulation",
    body: "Walls and ceiling get closed-cell spray foam for temperature control in Gulf South heat and humidity.",
  },
  {
    title: "Interior finish",
    body: "Moisture-resistant PVC wall and ceiling panels, LED lighting, electrical, and an LG mini-split.",
  },
  {
    title: "Tilt-bed delivery",
    body: "Finished units ship on a tilt-bed truck and set at ground level on your site.",
  },
];

const BUILD_PHOTOS = [
  {
    src: "/deliveries/cameron-cp2/delivery-4.webp",
    alt: "Open cargo doors showing the closed-cell spray foam interior of a climate-controlled container",
    caption: "Closed-cell spray foam inside a climate-controlled build",
  },
  {
    src: "/City-Pages-Pics/IMG_1042.webp",
    alt: "LG mini-split condenser and jobsite electrical panel mounted on a finished container",
    caption: "LG mini-split and jobsite electrical package",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bone animate-in fade-in duration-300">
      <div className="bg-concrete text-ink py-24 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">About Southern Container Solutions</h1>
        <p className="text-xl text-accent font-bold max-w-2xl mx-auto">
          Your project stays simple. Your cost stays upfront. Your container shows up ready to work.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 -mt-10 relative z-10">
        <div className="bg-white p-10 md:p-16 rounded border border-edge">
          <p className="text-lg text-ink leading-relaxed mb-8">
            Southern Container Solutions builds dependable, purpose built container offices and custom conversions for businesses, contractors, and property owners across the U.S. Our focus is simple: <span className="font-bold text-ink">deliver high value units with honest pricing, solid workmanship, and fast turnaround.</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="flex">
              <HardHat className="w-10 h-10 text-accent mr-4 flex-shrink-0" />
              <div>
                <h4 className="font-extrabold text-ink text-lg mb-2">Engineered for Durability</h4>
                <p className="text-sm text-subtle">Every unit has insulated walls, reliable electrical systems, quality HVAC, clean finishes, and secure steel construction. We design units that hold up and stay functional for years.</p>
              </div>
            </div>
            <div className="flex">
              <BookOpen className="w-10 h-10 text-accent mr-4 flex-shrink-0" />
              <div>
                <h4 className="font-extrabold text-ink text-lg mb-2">Transparent Process</h4>
                <p className="text-sm text-subtle">Buying a container office shouldn&apos;t require endless quoting or hard to find pricing. Every unit is listed clearly, and you can request to purchase with transparent next steps.</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded border border-edge flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="text-2xl font-extrabold text-ink mb-2">Need a custom modification?</h3>
              <p className="text-subtle text-sm">Our Louisiana facility handles complex builds daily.</p>
            </div>
            <div className="flex flex-col text-center md:text-right">
              <span className="font-bold text-ink">{LOCATION_LINE}</span>
              <a href={PHONE_TEL} className="text-accent font-bold hover:underline">{PHONE_DISPLAY}</a>
              <a href="mailto:info@southerncontainersolutions.com" className="text-subtle text-sm md:whitespace-nowrap hover:text-ink">info<wbr />@southerncontainersolutions.com</a>
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="build-process-heading" className="bg-concrete border-t border-edge py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-extrabold text-accent uppercase tracking-widest mb-3">From steel box to jobsite office</p>
            <h2 id="build-process-heading" className="text-3xl md:text-4xl font-extrabold text-ink tracking-tight">
              Our build process
            </h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {BUILD_STEPS.map((step, i) => (
              <li key={step.title} className="bg-white border border-edge rounded p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-rust text-bone text-sm font-extrabold flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </span>
                  <h3 className="font-extrabold text-ink text-lg">{step.title}</h3>
                </div>
                <p className="text-sm text-subtle leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUILD_PHOTOS.map((photo) => (
              <figure key={photo.src}>
                <div className="relative aspect-[4/3] rounded overflow-hidden bg-concrete">
                  <ScsImage
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-subtle italic">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
