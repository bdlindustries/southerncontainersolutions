import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import { getLiveInventory } from "@/lib/firebase";
import {
  PROJECT_SLUGS,
  galleryImagesForProject,
  getProjectBySlug,
} from "@/lib/projectsCatalog";
import { PROJECT_OPEN_QUESTIONS } from "@/lib/projectOpenQuestions";
import {
  buildProjectArticleJsonLd,
  buildProjectBreadcrumbJsonLd,
} from "@/lib/projectJsonLd";
import { buildProjectPageMetadata } from "@/lib/projectMetadata";

void PROJECT_OPEN_QUESTIONS;

export const dynamicParams = false;

export async function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return buildProjectPageMetadata(project);
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const images = galleryImagesForProject(project.slug);
  const inventory = await getLiveInventory();
  const breadcrumb = buildProjectBreadcrumbJsonLd(project);
  const article = buildProjectArticleJsonLd(project, images);

  return (
    <div className="min-h-screen bg-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />

      <header className="bg-slate-950 py-16 md:py-20 border-b-4 border-amber-500">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-500 mb-4">Project</p>
          <h1 className="text-3xl md:text-4xl font-black text-white leading-tight">{project.h1}</h1>
        </div>
      </header>

      <ProjectCaseStudy project={project} images={images} productInventory={inventory} />
    </div>
  );
}