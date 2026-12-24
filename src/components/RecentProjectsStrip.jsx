import Link from "next/link";
import ScsImage, { SCS_IMAGE_SIZES_CARD } from "@/components/ScsImage";
import {
  getProjectBySlug,
  galleryImagesForProject,
} from "@/lib/projectsCatalog";

const DEFAULT_SLUGS = [
  "houma-container-office",
  "belle-chasse-container-office",
  "cameron-parish-climate-storage",
];

const GRID_COLS = {
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export default function RecentProjectsStrip({ slugs = DEFAULT_SLUGS, className = "" }) {
  const projects = slugs.map(getProjectBySlug).filter(Boolean);
  if (projects.length === 0) return null;

  return (
    <section className={className}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <h2 className="text-3xl font-extrabold text-ink">Recent Projects</h2>
        <Link href="/projects" className="font-bold text-accent underline hover:text-accent">
          All projects and deliveries
        </Link>
      </div>
      <div className={`grid grid-cols-1 ${GRID_COLS[projects.length] ?? "md:grid-cols-3"} gap-6`}>
        {projects.map((project) => {
          const cover = galleryImagesForProject(project.slug)[0];
          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group bg-white rounded border border-edge overflow-hidden hover:border-accent transition-colors"
            >
              {cover ? (
                <div className="relative aspect-[4/3] bg-concrete">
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
                <p className="font-extrabold text-ink text-sm leading-snug group-hover:text-accent">
                  {project.h1}
                </p>
                <p className="text-subtle text-sm mt-2 line-clamp-2">{project.indexSummary}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
