import Link from "next/link";
import { MapPin } from "lucide-react";
import { getLocationDirectory, getLocationHref } from "@/lib/locationDirectory";

const STATE_HUB_PATH: Record<string, string> = {
  TX: "/locations/texas",
  MS: "/locations/mississippi",
  AL: "/locations/alabama",
  FL: "/locations/florida",
};

export default function LocationDirectory() {
  const regions = getLocationDirectory();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
      {regions.map((region) => (
        <section
          key={region.state}
          className="bg-white border border-edge rounded overflow-hidden"
        >
          <div className="bg-concrete px-6 py-4 border-b-4 border-accent">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
              {STATE_HUB_PATH[region.state] ? (
                <Link
                  href={STATE_HUB_PATH[region.state]}
                  className="text-lg font-extrabold text-ink tracking-tight hover:text-accent transition-colors"
                >
                  {region.stateName}
                </Link>
              ) : (
                <h2 className="text-lg font-extrabold text-ink tracking-tight">{region.stateName}</h2>
              )}
              <span className="ml-auto text-xs font-bold text-subtle uppercase tracking-widest">
                {region.state}
              </span>
            </div>
          </div>

          <div className="p-6 space-y-6">
            {region.sections.map((section) => (
              <div key={section.label}>
                <h3 className="text-xs font-extrabold text-accent uppercase tracking-widest mb-3">
                  {section.label}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {section.areas.map((area) => (
                    <li key={area.slug}>
                      <Link
                        href={getLocationHref(area)}
                        className="group flex items-center rounded border border-edge bg-white px-3 py-2.5 text-sm font-bold text-ink transition-all hover:border-accent/40 hover:bg-concrete hover:text-accent"
                      >
                        <span className="truncate">
                          {area.city}
                          <span className="text-subtle font-medium">, {area.state}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
