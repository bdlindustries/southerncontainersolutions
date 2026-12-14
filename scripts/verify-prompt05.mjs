import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const BUILD_APP = join(process.cwd(), ".next", "server", "app");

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

const BANNED = [
  "warranty",
  "guarantee",
  "financing available",
  "osha",
  "shipping containers for sale",
];

function visibleText(html) {
  let out = html.replace(/<script[\s\S]*?<\/script>/gi, " ");
  out = out.replace(/<style[\s\S]*?<\/style>/gi, " ");
  out = out.replace(/<[^>]+>/g, " ");
  return out.toLowerCase();
}

function walkHtml(dir, files = []) {
  if (!statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return files;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walkHtml(full, files);
    else if (name.endsWith(".html")) files.push(full);
  }
  return files;
}

const failures = [];
const htmlFiles = walkHtml(BUILD_APP);

for (const file of htmlFiles) {
  const raw = readFileSync(file, "utf8");
  const lower = visibleText(raw);
  const rel = file.replace(BUILD_APP, "").replace(/\\/g, "/");

  for (const term of BANNED) {
    if (lower.includes(term)) failures.push(`${rel}: banned "${term}"`);
  }

  const phoneMatches = lower.match(/\(\d{3}\)\s*\d{3}-\d{4}/g) ?? [];
  for (const phone of phoneMatches) {
    const digits = phone.replace(/\D/g, "");
    if (digits !== "9852512316") {
      failures.push(`${rel}: unexpected phone ${phone}`);
    }
  }
}

for (const slug of TIER1) {
  const file = join(BUILD_APP, "locations", `${slug}.html`);
  if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
    failures.push(`/locations/${slug}.html: missing`);
    continue;
  }
  const raw = readFileSync(file, "utf8");
  const h1Count = (raw.match(/<h1[\s>]/gi) ?? []).length;
  if (h1Count !== 1) failures.push(`/locations/${slug}.html: expected 1 H1, found ${h1Count}`);

  const faqLd = raw.match(/"@type"\s*:\s*"FAQPage"[\s\S]*?mainEntity"\s*:\s*(\[[\s\S]*?\])/i);
  if (!faqLd) {
    failures.push(`/locations/${slug}.html: missing FAQPage JSON-LD`);
  }
}

if (failures.length) {
  console.error("verify-prompt05 failed:\n" + failures.slice(0, 50).join("\n"));
  process.exit(1);
}

console.log(`verify-prompt05 passed (${htmlFiles.length} HTML files scanned, ${TIER1.length} Tier 1 pages).`);