import Link from "next/link";
import ScsImage, { SCS_IMAGE_SIZES_CARD } from "@/components/ScsImage";
import {
  getProjectBySlug,
  galleryImagesForProject,
} from "@/lib/projectsCatalog";

const FEATURED_SLUGS = [
  "houma-container-office",
  "belle-chasse-container-office",
  "cameron-parish-climate-storage",
];

export default function RecentProjectsStrip() {
  return (
    <section>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <h2 className="text-3xl font-black text-slate-950">Recent Projects</h2>
        <Link href="/projects" className="font-bold text-amber-700 underline hover:text-amber-800">
          All projects and deliveries
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FEATURED_SLUGS.map((slug) => {
          const project = getProjectBySlug(slug);
          if (!project) return null;
          const cover = galleryImagesForProject(slug)[0];
          return (
            <Link
              key={slug}
              href={`/projects/${slug}`}
              className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:border-amber-400 transition-colors"
            >
              {cover ? (
                <div className="relative aspect-[4/3] bg-slate-100">
                  <ScsImage
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes={SCS_IMAGE_SIZES_CARD}
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              ) : null}
              <div className="p-5">
                <p className="font-black text-slate-950 text-sm leading-snug group-hover:text-amber-800">
                  {project.h1}
                </p>
                <p className="text-slate-600 text-sm mt-2 line-clamp-2">{project.indexSummary}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}