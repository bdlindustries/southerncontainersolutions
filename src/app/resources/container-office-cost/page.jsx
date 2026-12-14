import Link from "next/link";
import { getLiveInventory } from "@/lib/firebase";
import { getResourceBuyerGuide } from "@/lib/resourceBuyerGuideCatalog";
import { buildResourceArticleMetadata } from "@/lib/resourceArticleMetadata";
import {
  buildCostGuideAnswerBox,
  buyerGuideCatalogProducts,
  pickResourceArticleImages,
  productHeightLabel,
  productShopPath,
  productWhatsIncludedShort,
  STANDARD_OFFICE_SPEC_BULLETS,
} from "@/lib/buyerGuideProducts";
import { COST_GUIDE_FAQS } from "@/lib/buyerGuideFaqs";
import ResourceArticleShell, {
  ResourceArticleCta,
  ResourceArticleFaqSection,
} from "@/components/ResourceArticleShell";

const SLUG = "container-office-cost";
const PHONE_TEL = "tel:+19852512316";
const PHONE_DISPLAY = "(985) 251-2316";

const article = getResourceBuyerGuide(SLUG);

export function generateMetadata() {
  return buildResourceArticleMetadata(article);
}

export default async function ContainerOfficeCostGuidePage() {
  const inventory = await getLiveInventory();
  const answerBox = buildCostGuideAnswerBox(inventory);
  const products = buyerGuideCatalogProducts(inventory);
  const images = pickResourceArticleImages(inventory, article.fallbackImagePath);

  return (
    <ResourceArticleShell article={article} faqs={COST_GUIDE_FAQS} articleImages={images}>
      {answerBox ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 md:p-8 mb-12 shadow-sm">
          <h2 className="text-xs font-black text-amber-800 uppercase tracking-widest mb-4">
            Published prices from our shop
          </h2>
          <p className="text-slate-900 text-lg leading-relaxed font-medium">{answerBox}</p>
        </div>
      ) : null}

      <article className="prose prose-lg prose-slate max-w-none prose-headings:font-black prose-h2:text-3xl prose-a:text-amber-700 prose-a:font-bold hover:prose-a:text-amber-800">
        <div className="not-prose overflow-x-auto rounded-2xl border border-slate-200 mb-12">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-950 text-white">
              <tr>
                <th className="px-4 py-3 font-black">Model</th>
                <th className="px-4 py-3 font-black">Height</th>
                <th className="px-4 py-3 font-black">Price</th>
                <th className="px-4 py-3 font-black">What&apos;s included</th>
                <th className="px-4 py-3 font-black">Availability</th>
                <th className="px-4 py-3 font-black">Shop</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t border-slate-100 align-top">
                  <td className="px-4 py-3 font-bold text-slate-950">{product.title}</td>
                  <td className="px-4 py-3 text-slate-700">{productHeightLabel(product)}</td>
                  <td className="px-4 py-3 text-slate-900 font-bold">
                    {product.priceStr}{" "}
                    <span className="block text-xs font-semibold text-slate-500 uppercase">+ freight</span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{productWhatsIncludedShort(product)}</td>
                  <td className="px-4 py-3 text-slate-700">{product.availability}</td>
                  <td className="px-4 py-3">
                    <Link href={productShopPath(product)} className="font-bold text-amber-700 underline">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>What&apos;s Included in the Price</h2>
        <p>
          Published shop prices cover the finished build at our Covington yard for container offices and
          climate-controlled storage models listed above—not freight, site work, or utility connections.
        </p>
        <p>Standard finished <strong>office</strong> builds include:</p>
        <ul>
          {STANDARD_OFFICE_SPEC_BULLETS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Outlet counts, window counts, and lighting differ between 20&apos; and 40&apos; offices—see each
          product page for the exact electrical and fenestration package. Climate-controlled storage units
          include insulation and HVAC appropriate to that model on the shop page.
        </p>

        <h2>What Adds to Your Total</h2>
        <ul>
          <li>
            <strong>Freight:</strong> quoted by distance from Covington and by site access; paid directly
            to the third-party carrier when you schedule delivery.
          </li>
          <li>
            <strong>Site prep:</strong> a flat, firm surface plus straight clearance—about 60 feet for a
            20&apos; and about 100 to 120 feet for a 40&apos;. See our{" "}
            <Link href="/resources/site-prep-delivery">site prep and delivery guide</Link>.
          </li>
          <li>
            <strong>Power:</strong> your electrician ties temporary service into the jobsite breaker panel.
          </li>
          <li>
            <strong>Permits:</strong> check with your parish or city permitting office before delivery.
          </li>
          <li>
            <strong>Custom changes:</strong> extra windows, door placement, half bath, electrical upgrades,
            and similar modifications are quoted per build on our{" "}
            <Link href="/custom-builds">custom builds page</Link>.
          </li>
        </ul>

        <h2>Why Prices Vary Between Sellers</h2>
        <p>
          Container office quotes are not interchangeable stickers. Compare specifications, not headlines.
          Questions to ask any seller:
        </p>
        <ul>
          <li>One-trip or used container shell?</li>
          <li>Standard height or high cube on 40&apos; builds?</li>
          <li>What insulation, and how thick?</li>
          <li>HVAC included—and what size?</li>
          <li>Interior wall finish?</li>
          <li>How many outlets?</li>
          <li>Barred windows?</li>
          <li>Is freight included in the listed price?</li>
        </ul>

        <h2>Buy or Rent?</h2>
        <p>
          Buying suits long or repeat use when you want a finished unit you can move between jobs. Rentals
          through our partner Big Rentals work well for shorter jobs closer to Covington; farther out,
          long-term rentals with delivery quoted by distance are usually the better fit. See our{" "}
          <Link href="/rentals">rentals page</Link>.
        </p>

        <h2>Paying for Your Unit</h2>
        <p>Units are paid in full before delivery. We do not offer financing.</p>
      </article>

      <ResourceArticleFaqSection faqs={COST_GUIDE_FAQS} />

      <ResourceArticleCta
        title="Get a freight quote"
        body={`Call ${PHONE_DISPLAY} or request delivery details—prices above are for the finished build only.`}
        primaryHref={PHONE_TEL}
        primaryLabel={`Call ${PHONE_DISPLAY}`}
        secondaryHref="/delivery"
        secondaryLabel="Request a quote"
      />

      <p className="mt-8 text-center text-slate-600 font-medium">
        <Link href="/container-offices" className="text-amber-700 font-bold underline">
          Container offices hub
        </Link>
        {" · "}
        <Link href="/shop" className="text-amber-700 font-bold underline">
          Shop inventory
        </Link>
      </p>
    </ResourceArticleShell>
  );
}