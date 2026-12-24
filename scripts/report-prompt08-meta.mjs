/**
 * Post-build report: title/meta lengths for Prompt 08 polish targets.
 * Run after `npm run build` (reads `.next/server/app` HTML + source constants).
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const BUILD = join(ROOT, ".next", "server", "app");

const TIER1 = new Set([
  "covington-la",
  "mandeville-la",
  "slidell-la",
  "hammond-la",
  "new-orleans-la",
  "baton-rouge-la",
  "houma-la",
  "cameron-la",
]);
const HUBS = new Set(["texas", "mississippi", "alabama", "florida"]);

function extractConst(filePath, name) {
  const src = readFileSync(join(ROOT, filePath), "utf8");
  const re = new RegExp(
    `export const ${name}\\s*=\\s*\\n?\\s*["'\`]((?:\\\\.|[^"'\`])+)["'\`]`,
  );
  const m = src.match(re);
  if (!m) throw new Error(`Could not find ${name} in ${filePath}`);
  return m[1].replace(/\\n/g, "\n").replace(/\$\{PHONE_DISPLAY\}/g, PHONE_DISPLAY);
}

const PHONE_DISPLAY = readFileSync(join(ROOT, "src/lib/phone.js"), "utf8").match(
  /PHONE_DISPLAY = "([^"]+)"/,
)[1];

function metaFromHtml(html) {
  const m = html.match(/name="description" content="([^"]+)"/);
  return m
    ? m[1].replace(/&#x27;/g, "'").replace(/&amp;/g, "&")
    : "";
}

function titleFromHtml(html) {
  const m = html.match(/<title>([^<]+)<\/title>/);
  return m
    ? m[1].replace(/&#x27;/g, "'").replace(/&amp;/g, "&")
    : "";
}

function line(label, title, meta) {
  console.log(label);
  console.log(`  TITLE ${title.length}: ${title}`);
  console.log(`  META ${meta.length}: ${meta}\n`);
}

function readBuilt(rel) {
  const path = join(BUILD, rel);
  if (!existsSync(path)) {
    throw new Error(`Missing built HTML: ${rel} (run npm run build first)`);
  }
  return readFileSync(path, "utf8");
}

const homeMeta = extractConst(
  "src/lib/containerOfficesMetadata.js",
  "HOME_META_DESCRIPTION",
);
const OFFICE_IDS = ["scs-20-office", "scs-40-office", "scs-40-combo"];
const seed = readFileSync(join(ROOT, "src/lib/data.js"), "utf8");
const prices = OFFICE_IDS.map((id) => {
  const block = seed.match(new RegExp(`id:\\s*"${id}"[\\s\\S]*?price:\\s*(\\d+)`));
  return block ? Number(block[1]) : null;
}).filter((n) => n != null);
const minPrice = prices.length ? Math.min(...prices) : null;
const homeTitle =
  minPrice != null
    ? `Container Offices for Sale in Louisiana | From $${minPrice.toLocaleString("en-US")}`
    : titleFromHtml(readBuilt("container-offices.html"));

line("/", homeTitle, homeMeta);

const shopSrc = readFileSync(join(ROOT, "src/app/shop/page.jsx"), "utf8");
const shopTitle = shopSrc.match(/const SHOP_TITLE = "([^"]+)"/)?.[1] ?? "";
const shopMeta = (shopSrc.match(/const SHOP_DESCRIPTION =\s*\n\s*["`]([^"`]+)["`]/)?.[1] ?? "").replace(
  /\$\{PHONE_DISPLAY\}/g,
  PHONE_DISPLAY,
);
line("/shop", shopTitle, shopMeta);

const projectsHtml = readBuilt("projects.html");
line("/projects", titleFromHtml(projectsHtml), metaFromHtml(projectsHtml));

for (const hub of ["texas", "mississippi", "alabama", "florida"]) {
  const html = readBuilt(`locations/${hub}.html`);
  line(`/locations/${hub}`, titleFromHtml(html), metaFromHtml(html));
}

const locDir = join(BUILD, "locations");
const metas = [];
for (const f of readdirSync(locDir)) {
  if (!f.endsWith(".html")) continue;
  const slug = f.replace(".html", "");
  if (HUBS.has(slug) || TIER1.has(slug)) continue;
  const html = readFileSync(join(locDir, f), "utf8");
  const meta = metaFromHtml(html);
  if (meta) metas.push({ slug, len: meta.length });
}
metas.sort((a, b) => a.len - b.len);
const kenner = metas.find((m) => m.slug === "kenner-la");
console.log(
  `Tier 2 location meta: min ${metas[0]?.len} (${metas[0]?.slug}), max ${metas[metas.length - 1]?.len} (${metas[metas.length - 1]?.slug}), n=${metas.length}`,
);
if (kenner) console.log(`kenner-la meta: ${kenner.len} chars`);