import Link from "next/link";
import ScsImage, { SCS_IMAGE_SIZES_CARD } from "@/components/ScsImage";
import {
  PROJECTS,
  galleryImagesForProject,
} from "@/lib/projectsCatalog";
import {
  buildProjectsIndexBreadcrumbJsonLd,
  buildProjectsIndexItemListJsonLd,
} from "@/lib/projectJsonLd";
import { buildProjectsIndexMetadata } from "@/lib/projectMetadata";

export const metadata = buildProjectsIndexMetadata();

export default function ProjectsIndexPage() {
  const breadcrumb = buildProjectsIndexBreadcrumbJsonLd();
  const itemList = buildProjectsIndexItemListJsonLd(PROJECTS);

  return (
    <div className="min-h-screen bg-bone">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <header className="bg-concrete py-16 md:py-20 border-b-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-ink leading-tight mb-4">
            Recent Projects and Deliveries
          </h1>
          <p className="text-lg text-subtle max-w-2xl leading-relaxed">
            Documented container office and climate storage deliveries built in Covington, LA and
            placed on real Louisiana jobsites—photos and facts from the field, not stock renderings.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => {
            const images = galleryImagesForProject(project.slug);
            const cover = images[0];
            return (
              <article
                key={project.slug}
                className="bg-white rounded border border-edge overflow-hidden flex flex-col"
              >
                {cover ? (
                  <div className="relative aspect-[16/10] bg-concrete">
                    <ScsImage
                      src={cover.src}
                      alt={cover.alt}
                      fill
                      sizes={SCS_IMAGE_SIZES_CARD}
                      className="object-cover"
                    />
                  </div>
                ) : null}
                <div className="p-6 md:p-8 flex flex-col flex-1">
                  <h2 className="text-xl font-extrabold text-ink mb-3">{project.h1}</h2>
                  <p className="text-subtle mb-6 flex-1">{project.indexSummary}</p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex font-bold text-accent hover:text-accent underline"
                  >
                    Read the project write-up
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}