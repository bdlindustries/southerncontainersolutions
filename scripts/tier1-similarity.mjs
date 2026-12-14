import { readFileSync, readdirSync } from "node:fs";
import { join, basename } from "node:path";

const BUILD_LOC = join(process.cwd(), ".next", "server", "app", "locations");

const TIER1 = [
  "covington-la",
  "mandeville-la",
  "slidell-la",
  "hammond-la",
  "new-orleans-la",
  "baton-rouge-la",
  "houma-la",
  "cameron-la",
];

function stripHtml(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function cityTokenFromPath(filePath) {
  return basename(filePath, ".html").replace(/-/g, " ");
}

function shingles(text, n = 5) {
  const words = text.split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i <= words.length - n; i += 1) {
    set.add(words.slice(i, i + n).join(" "));
  }
  return set;
}

function jaccard(a, b) {
  if (!a.size && !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter += 1;
  return inter / (a.size + b.size - inter);
}

const files = readdirSync(BUILD_LOC)
  .filter((f) => f.endsWith(".html") && !["texas", "mississippi", "alabama", "florida"].includes(f.replace(".html", "")))
  .map((f) => join(BUILD_LOC, f));

const normalized = files.map((file) => {
  const raw = stripHtml(readFileSync(file, "utf8"));
  const city = cityTokenFromPath(file);
  const tokenized = raw.replace(
    new RegExp(city.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"),
    "{{city}}",
  );
  return { slug: basename(file, ".html"), shingles: shingles(tokenized) };
});

const bySlug = Object.fromEntries(normalized.map((n) => [n.slug, n]));

for (const slug of TIER1) {
  const page = bySlug[slug];
  if (!page) {
    console.log(`${slug}\tmissing`);
    continue;
  }
  let max = 0;
  let partner = "";
  for (const other of normalized) {
    if (other.slug === slug) continue;
    const score = jaccard(page.shingles, other.shingles);
    if (score > max) {
      max = score;
      partner = other.slug;
    }
  }
  console.log(`${slug}\t${max.toFixed(4)}\t${partner}`);
}