import Link from "next/link";
import { getLiveInventory } from "@/lib/firebase";
import { getResourceBuyerGuide } from "@/lib/resourceBuyerGuideCatalog";
import { buildResourceArticleMetadata } from "@/lib/resourceArticleMetadata";
import { getOfficeProductById, officeProductsForPage } from "@/lib/officeProducts";
import { buildOfficeComparisonRows } from "@/lib/containerOfficesComparison";
import { pickResourceArticleImages, productShopPath } from "@/lib/buyerGuideProducts";
import { TWENTY_VS_FORTY_FAQS } from "@/lib/buyerGuideFaqs";
import ResourceArticleShell, {
  ResourceArticleCta,
  ResourceArticleFaqSection,
} from "@/components/ResourceArticleShell";

const SLUG = "20ft-vs-40ft-container-office";
const PHONE_TEL = "tel:+19852512316";
const PHONE_DISPLAY = "(985) 251-2316";

const article = getResourceBuyerGuide(SLUG);

export function generateMetadata() {
  return buildResourceArticleMetadata(article);
}

export default async function TwentyVsFortyOfficePage() {
  const inventory = await getLiveInventory();
  const offices = officeProductsForPage(inventory);
  const p20 = getOfficeProductById(offices, "scs-20-office");
  const p40 = getOfficeProductById(offices, "scs-40-office");
  const combo = getOfficeProductById(offices, "scs-40-combo");
  const comparisonRows = buildOfficeComparisonRows(offices);
  const images = pickResourceArticleImages(inventory, article.fallbackImagePath);

  return (
    <ResourceArticleShell article={article} faqs={TWENTY_VS_FORTY_FAQS} articleImages={images}>
      <article className="prose prose-lg prose-slate max-w-none prose-headings:font-black prose-h2:text-3xl prose-a:text-amber-700 prose-a:font-bold">
        <p>
          Every finished office we build in Covington is either a 20&apos; standard-height unit or a 40&apos;
          high cube. The third option splits a 40&apos; high cube between a finished office (same spec as our
          20&apos; office) and a lockable storage bay. Use this side-by-side to pick the footprint that
          matches your pad and crew—prices below come from the same live inventory as our shop page.
        </p>

        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 my-10">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-950 text-white">
              <tr>
                <th className="px-4 py-3 font-black">Spec</th>
                <th className="px-4 py-3 font-black">20&apos; office</th>
                <th className="px-4 py-3 font-black">40&apos; office</th>
                <th className="px-4 py-3 font-black">40&apos; office/storage combo</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-slate-100">
                <th className="px-4 py-3 font-bold text-slate-950">Height</th>
                <td className="px-4 py-3 text-slate-700">Standard height</td>
                <td className="px-4 py-3 text-slate-700">High cube</td>
                <td className="px-4 py-3 text-slate-700">High cube</td>
              </tr>
              <tr className="border-t border-slate-100">
                <th className="px-4 py-3 font-bold text-slate-950">Published price</th>
                <td className="px-4 py-3 text-slate-900 font-bold">{p20?.priceStr ?? "—"} + freight</td>
                <td className="px-4 py-3 text-slate-900 font-bold">{p40?.priceStr ?? "—"} + freight</td>
                <td className="px-4 py-3 text-slate-900 font-bold">{combo?.priceStr ?? "—"} + freight</td>
              </tr>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-t border-slate-100 align-top">
                  <th className="px-4 py-3 font-bold text-slate-950">{row.label}</th>
                  <td className="px-4 py-3 text-slate-700">{row.col20}</td>
                  <td className="px-4 py-3 text-slate-700">{row.col40}</td>
                  <td className="px-4 py-3 text-slate-700">{row.colCombo}</td>
                </tr>
              ))}
              <tr className="border-t border-slate-100">
                <th className="px-4 py-3 font-bold text-slate-950">Delivery clearance</th>
                <td className="px-4 py-3 text-slate-700">About 60 ft straight</td>
                <td className="px-4 py-3 text-slate-700">About 100–120 ft straight</td>
                <td className="px-4 py-3 text-slate-700">About 100–120 ft straight</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Who Each Size Fits</h2>
        <ul>
          <li>
            <strong>20&apos; office:</strong> tight sites, utility corridors, and remote pads where you
            need a superintendent or small crew workspace without sacrificing laydown width.
          </li>
          <li>
            <strong>40&apos; office:</strong> multiple workstations, plan tables, or a divided layout for
            owners, safety, and IT on one pad.
          </li>
          <li>
            <strong>Combo:</strong> finished office plus lockable dry storage in one delivered 40&apos; high
            cube when tools and paperwork should stay separated but on the same drop.
          </li>
        </ul>
        <p>
          Our 40&apos; units are built from high cube containers. Our 20&apos; units are standard height.
        </p>

        <h2>Shop the Three Office Layouts</h2>
        <ul>
          {p20 ? (
            <li>
              <Link href={productShopPath(p20)}>{p20.title}</Link> — {p20.priceStr} + freight
            </li>
          ) : null}
          {p40 ? (
            <li>
              <Link href={productShopPath(p40)}>{p40.title}</Link> — {p40.priceStr} + freight
            </li>
          ) : null}
          {combo ? (
            <li>
              <Link href={productShopPath(combo)}>{combo.title}</Link> — {combo.priceStr} + freight
            </li>
          ) : null}
        </ul>
        <p>
          Need the full comparison hub? Visit{" "}
          <Link href="/container-offices">/container-offices</Link> or browse{" "}
          <Link href="/shop">shop inventory</Link>.
        </p>
      </article>

      <ResourceArticleFaqSection faqs={TWENTY_VS_FORTY_FAQS} />

      <ResourceArticleCta
        title="Pick a size and request freight"
        body={`Call ${PHONE_DISPLAY} with your delivery address, or start from a shop listing.`}
        primaryHref="/shop"
        primaryLabel="Shop inventory"
        secondaryHref={PHONE_TEL}
        secondaryLabel={`Call ${PHONE_DISPLAY}`}
      />
    </ResourceArticleShell>
  );
}