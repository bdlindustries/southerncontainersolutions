import Link from "next/link";
import { getLiveInventory } from "@/lib/firebase";
import { getResourceBuyerGuide } from "@/lib/resourceBuyerGuideCatalog";
import { buildResourceArticleMetadata } from "@/lib/resourceArticleMetadata";
import {
  pickResourceArticleImages,
  STANDARD_OFFICE_SPEC_BULLETS,
} from "@/lib/buyerGuideProducts";
import { OFFICE_VS_TRAILER_FAQS } from "@/lib/buyerGuideFaqs";
import ResourceArticleShell, {
  ResourceArticleCta,
  ResourceArticleFaqSection,
} from "@/components/ResourceArticleShell";
import { PHONE_TEL, PHONE_DISPLAY } from "@/lib/phone";

const SLUG = "container-office-vs-office-trailer";

const article = getResourceBuyerGuide(SLUG);

export function generateMetadata() {
  return buildResourceArticleMetadata(article);
}

export default async function ContainerOfficeVsTrailerPage() {
  const inventory = await getLiveInventory();
  const images = pickResourceArticleImages(inventory, article.fallbackImagePath);

  return (
    <ResourceArticleShell article={article} faqs={OFFICE_VS_TRAILER_FAQS} articleImages={images}>
      <article className="prose max-w-none">
        <p>
          Louisiana and Gulf Coast jobsites punish field offices with heat, humidity, theft risk, and mud.
          Mobile office trailers and finished container offices both show up on plant gates—but they set up
          differently and age differently. This guide compares the two formats fairly so procurement teams
          can match the tool to the job.
        </p>

        <div className="not-prose overflow-x-auto rounded border border-edge my-10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-concrete text-ink">
              <tr>
                <th className="px-4 py-3 font-extrabold">Topic</th>
                <th className="px-4 py-3 font-extrabold">Container office (our builds)</th>
                <th className="px-4 py-3 font-extrabold">Mobile office trailer (typical)</th>
              </tr>
            </thead>
            <tbody className="text-ink">
              <tr className="border-t border-edge align-top">
                <th className="px-4 py-3 font-bold text-ink">Setup</th>
                <td className="px-4 py-3">
                  Ground level on a tilt-bed drop—no stairs, blocking, or skirting to maintain.
                </td>
                <td className="px-4 py-3">
                  Wheels, leveling, stairs or ramps, tie-downs, and skirting are typically part of trailer
                  setup and maintenance.
                </td>
              </tr>
              <tr className="border-t border-edge align-top">
                <th className="px-4 py-3 font-bold text-ink">Walls &amp; doors</th>
                <td className="px-4 py-3">
                  Steel shell, steel man door with deadbolt, barred sliding windows, and lockable cargo
                  doors.
                </td>
                <td className="px-4 py-3">
                  Typically wood-frame walls, lighter exterior skins, and hinged doors—easier to force than
                  a steel man door on a container.
                </td>
              </tr>
              <tr className="border-t border-edge align-top">
                <th className="px-4 py-3 font-bold text-ink">Moving equipment in</th>
                <td className="px-4 py-3">Operational rear cargo doors for desks, racks, and wide gear.</td>
                <td className="px-4 py-3">
                  Usually a single personnel door and steps—large items may need disassembly or a forklift
                  through a side door when available.
                </td>
              </tr>
              <tr className="border-t border-edge align-top">
                <th className="px-4 py-3 font-bold text-ink">Heat &amp; humidity</th>
                <td className="px-4 py-3">
                  2-inch closed-cell spray foam plus a 12,000 BTU LG mini-split on every finished office we
                  build.
                </td>
                <td className="px-4 py-3">
                  Varies by fleet; fiberglass batts in a trailer wall can trap moisture against skin
                  panels in Gulf humidity.
                </td>
              </tr>
              <tr className="border-t border-edge align-top">
                <th className="px-4 py-3 font-bold text-ink">Relocation</th>
                <td className="px-4 py-3">
                  Both need a truck; containers move on tilt-bed trailers with straight clearance (about 60
                  ft for 20&apos;, about 100–120 ft for 40&apos;).
                </td>
                <td className="px-4 py-3">
                  Trailers tow or haul as a wheeled unit; container moves as a single steel box without
                  maintaining trailer skirting.
                </td>
              </tr>
              <tr className="border-t border-edge align-top">
                <th className="px-4 py-3 font-bold text-ink">Layout</th>
                <td className="px-4 py-3">
                  Fixed 20&apos; or 40&apos; footprints; office/storage combo splits one 40&apos; high cube
                  between desk space and a lockable bay.
                </td>
                <td className="px-4 py-3">
                  Trailer fleets often include wider double-wide plans and built-in restrooms on longer-term
                  rental units—ask your vendor what is on the lease.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>When a Trailer Makes More Sense</h2>
        <ul>
          <li>
            You need a very large open floor plan or private restrooms today and your rental vendor has those
            layouts on the lot.
          </li>
          <li>
            The job is short, local, and a rental trailer is already staged by your GC with power and
            furniture.
          </li>
          <li>
            Site access favors a wheeled unit that can be repositioned without tilting a steel box off a
            trailer bed.
          </li>
        </ul>

        <h2>When a Container Office Wins</h2>
        <ul>
          <li>Security on theft-prone urban or open industrial pads.</li>
          <li>Ground-level access without stair towers on tight lots.</li>
          <li>Insulation and HVAC suited to Louisiana humidity on multi-month jobs.</li>
          <li>Long or repeat use when you want to own the asset and move it between sites.</li>
        </ul>
        <p>
          Start with our{" "}
          <Link href="/resources/urban-jobsite-theft-prevention">urban jobsite theft prevention guide</Link>{" "}
          and{" "}
          <Link href="/resources/petrochemical-turnaround-trailers">
            petrochemical turnaround staging notes
          </Link>
          , then compare published builds on the{" "}
          <Link href="/container-offices">container offices page</Link>.
        </p>

        <h2>What Our Offices Include</h2>
        <ul>
          {STANDARD_OFFICE_SPEC_BULLETS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Outlet counts, windows, and lighting scale with 20&apos; versus 40&apos; models—details on{" "}
          <Link href="/container-offices">/container-offices</Link> and each shop listing.
        </p>
      </article>

      <ResourceArticleFaqSection faqs={OFFICE_VS_TRAILER_FAQS} />

      <ResourceArticleCta
        title="Compare finished container offices"
        body={`Published prices and specs are on our shop. Call ${PHONE_DISPLAY} to schedule an appointment viewing in Covington.`}
        primaryHref="/container-offices"
        primaryLabel="Container offices hub"
        secondaryHref="/shop"
        secondaryLabel="Shop inventory"
      />
    </ResourceArticleShell>
  );
}