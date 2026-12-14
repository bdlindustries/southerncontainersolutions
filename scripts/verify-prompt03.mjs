import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const BUILD_APP = join(process.cwd(), ".next", "server", "app");

const BANNED = [
  "warranty",
  "guarantee",
  "financing available",
  "osha",
  "shipping containers for sale",
  "123.png",
  "verified delivery photos",
];

const FAR_STATES = ["-tx", "-ms", "-al", "-fl"];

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
  const lower = readFileSync(file, "utf8").toLowerCase();
  const rel = file.replace(BUILD_APP, "").replace(/\\/g, "/");

  for (const term of BANNED) {
    if (lower.includes(term)) failures.push(`${rel}: banned "${term}"`);
  }

  if (rel.includes("/locations/") && lower.includes('"@type":"product"')) {
    failures.push(`${rel}: Product JSON-LD on location page`);
  }

  if (FAR_STATES.some((s) => rel.includes(s)) && (lower.includes("short-term") || lower.includes("short term"))) {
    failures.push(`${rel}: short-term wording on far-state page`);
  }

  if (lower.includes("our delivery in") && !rel.includes("houma-la") && !rel.includes("cameron-la")) {
    failures.push(`${rel}: "Our Delivery in" on non-delivery city page`);
  }
}

const deliveryOnly = htmlFiles.filter((f) => {
  const lower = readFileSync(f, "utf8").toLowerCase();
  return lower.includes("our delivery in");
});

for (const file of deliveryOnly) {
  const rel = file.replace(BUILD_APP, "");
  if (!rel.includes("houma-la") && !rel.includes("cameron-la")) {
    failures.push(`${rel}: unexpected delivery heading page`);
  }
}

if (failures.length) {
  console.error("verify-prompt03 failed:\n" + failures.slice(0, 40).join("\n"));
  process.exit(1);
}

console.log(`verify-prompt03 passed (${htmlFiles.length} HTML files scanned).`);