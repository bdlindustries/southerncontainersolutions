import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, basename } from "node:path";

const BUILD_LOC = join(process.cwd(), ".next", "server", "app", "locations");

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
  const name = basename(filePath, ".html");
  return name.replace(/-/g, " ");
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
  const tokenized = raw.replace(new RegExp(city.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), "{{city}}");
  return { file, shingles: shingles(tokenized) };
});

const pairs = [];
for (let i = 0; i < normalized.length; i += 1) {
  for (let j = i + 1; j < normalized.length; j += 1) {
    const score = jaccard(normalized[i].shingles, normalized[j].shingles);
    pairs.push({ a: basename(normalized[i].file), b: basename(normalized[j].file), score });
  }
}

pairs.sort((x, y) => y.score - x.score);
const scores = pairs.map((p) => p.score);
scores.sort((a, b) => a - b);
const median = scores[Math.floor(scores.length / 2)] ?? 0;
const max = scores[scores.length - 1] ?? 0;
const over06 = pairs.filter((p) => p.score > 0.6).length;

console.log(
  JSON.stringify(
    {
      pages: files.length,
      pairs: pairs.length,
      median: Number(median.toFixed(4)),
      max: Number(max.toFixed(4)),
      pairsOver06: over06,
      top15: pairs.slice(0, 15).map((p) => ({
        a: p.a,
        b: p.b,
        score: Number(p.score.toFixed(4)),
      })),
    },
    null,
    2,
  ),
);