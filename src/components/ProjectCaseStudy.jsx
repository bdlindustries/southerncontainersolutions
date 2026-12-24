import Link from "next/link";
import ProjectGallery from "@/components/ProjectGallery";
import { getServiceAreaBySlug } from "@/lib/data/serviceAreas";
import { resolveProjectProductContext } from "@/lib/projectProductCopy";
import { PHONE_DISPLAY as PHONE, PHONE_TEL } from "@/lib/phone";


export default function ProjectCaseStudy({ project, images, productInventory }) {
  const product = resolveProjectProductContext(project.productCatalogId, productInventory);
  const houmaArea = project.useHoumaBuildModifications
    ? getServiceAreaBySlug("houma-la")
    : null;
  const houmaMods = houmaArea?.buildModifications;

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 md:py-20 space-y-12">
      <ProjectGallery images={images} />

      <section className="bg-white rounded border border-edge p-8 md:p-10">
        <h2 className="text-2xl font-extrabold text-ink mb-4">Project facts</h2>
        <dl className="grid sm:grid-cols-2 gap-4 text-ink">
          <div>
            <dt className="text-xs font-extrabold uppercase tracking-widest text-subtle">Location</dt>
            <dd className="font-semibold mt-1">{project.locationFact}</dd>
          </div>
          <div>
            <dt className="text-xs font-extrabold uppercase tracking-widest text-subtle">Unit type</dt>
            <dd className="font-semibold mt-1">{project.unitTypeFact}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-extrabold uppercase tracking-widest text-subtle">
              Delivery method
            </dt>
            <dd className="font-semibold mt-1">{project.deliveryMethodFact}</dd>
          </div>
          {project.yearFact ? (
            <div>
              <dt className="text-xs font-extrabold uppercase tracking-widest text-subtle">Year</dt>
              <dd className="font-semibold mt-1">{project.yearFact}</dd>
            </div>
          ) : null}
          {project.unitsFact ? (
            <div>
              <dt className="text-xs font-extrabold uppercase tracking-widest text-subtle">Units</dt>
              <dd className="font-semibold mt-1">{project.unitsFact}</dd>
            </div>
          ) : null}
        </dl>
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-ink mb-4">The Job</h2>
        {project.theJob.map((para) => (
          <p key={para} className="text-lg text-ink leading-relaxed mb-4 last:mb-0">
            {para}
          </p>
        ))}
      </section>

      <section className="bg-white rounded border border-edge p-8 md:p-10 space-y-6">
        <h2 className="text-2xl font-extrabold text-ink">What We Delivered</h2>
        <p className="text-lg text-ink leading-relaxed">{project.whatWeDeliveredLead}</p>
        {product ? (
          <>
            <p className="text-ink">
              See the{" "}
              <Link href={product.href} className="font-bold text-accent underline">
                {project.shopProductLabel}
              </Link>{" "}
              on our shop for published pricing and full specs.
            </p>
            <p className="text-ink font-semibold">Our standard build includes:</p>
            <ul className="list-disc pl-6 space-y-2 text-ink">
              {product.features.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        ) : null}
        {houmaMods ? (
          <div className="border-t border-edge pt-6 space-y-6">
            <h3 className="text-lg font-extrabold text-ink">{houmaMods.heading}</h3>
            {houmaMods.groups.map((group) => (
              <div key={group.title}>
                <h4 className="font-bold text-ink mb-2">{group.title}</h4>
                <ul className="list-disc pl-6 space-y-1 text-ink">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p>
              <Link
                href="/locations/houma-la"
                className="font-bold text-accent underline hover:text-accent"
              >
                Houma location page
              </Link>
            </p>
          </div>
        ) : null}
        {project.slug === "cameron-parish-climate-storage" ? (
          <p>
            <Link
              href="/climate-controlled-storage-containers"
              className="font-bold text-accent underline"
            >
              Climate-controlled storage containers
            </Link>
          </p>
        ) : null}
      </section>

      <section>
        <h2 className="text-2xl font-extrabold text-ink mb-4">Delivery</h2>
        <p className="text-lg text-ink leading-relaxed">
          Units leave our Covington, LA build yard on tilt-bed trailers and are placed flat on the
          ground at grade level. Freight is quoted by distance and site access and is paid directly
          to the third-party carrier. Review our{" "}
          <Link
            href="/resources/site-prep-delivery"
            className="font-bold text-accent underline"
          >
            site prep and delivery guide
          </Link>{" "}
          before your drop date.
        </p>
      </section>

      <section className="bg-concrete rounded border border-edge p-8 md:p-10">
        <h2 className="text-2xl font-extrabold text-ink mb-4">Need One Like This?</h2>
        <p className="text-lg text-ink leading-relaxed">
          Browse{" "}
          <Link
            href={project.needOneLikeThisPrimaryHref}
            className="font-bold text-accent underline"
          >
            {project.needOneLikeThisPrimaryLabel}
          </Link>{" "}
          or call{" "}
          <a href={PHONE_TEL} className="font-bold text-accent">
            {PHONE}
          </a>
          . Units can be seen by appointment only.
        </p>
      </section>
    </div>
  );
}