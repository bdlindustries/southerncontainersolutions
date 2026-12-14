import Link from "next/link";
import { LOCATION_PROJECT_LINKS } from "@/lib/projectsCatalog";
import { normalizeLocationSlug } from "@/lib/locationSlugs";

export default function LocationProjectLinks({ slug }) {
  const block = LOCATION_PROJECT_LINKS[normalizeLocationSlug(slug)];
  if (!block?.links?.length) return null;

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10">
      <h2 className="text-xl font-black text-slate-950 mb-3">Project write-ups</h2>
      {block.intro ? (
        <p className="text-slate-700 mb-3 font-medium">{block.intro}</p>
      ) : null}
      <ul className="space-y-2">
        {block.links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-bold text-amber-700 hover:text-amber-800 underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}