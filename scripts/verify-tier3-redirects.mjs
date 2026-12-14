import { readFileSync } from "node:fs";
import { join } from "node:path";
import { TIER3_LOCATION_REDIRECTS } from "../src/lib/tier3LocationConsolidation.ts";

const manifestPath = join(process.cwd(), ".next", "routes-manifest.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const redirects = manifest.redirects ?? [];

function normalizeDest(destination) {
  return destination.replace(/\/$/, "") || "/";
}

function findSingleRedirect(sourcePath) {
  const exact = redirects.filter((r) => r.source === sourcePath);
  if (exact.length !== 1) {
    return { error: `expected 1 rule for ${sourcePath}, found ${exact.length}` };
  }
  return { destination: normalizeDest(exact[0].destination) };
}

const failures = [];
const tier3Slugs = new Set(TIER3_LOCATION_REDIRECTS.map((r) => r.slug));

for (const { slug, destination } of TIER3_LOCATION_REDIRECTS) {
  const expected = normalizeDest(destination);
  const paths = [`/service-areas/${slug}`, `/${slug}`];

  for (const path of paths) {
    const hit = findSingleRedirect(path);
    if (hit.error) {
      failures.push(hit.error);
      continue;
    }
    if (hit.destination !== expected) {
      failures.push(`${path}: expected ${expected}, got ${hit.destination}`);
      continue;
    }
    const slugInDest = hit.destination.replace(/^\/locations\//, "");
    if (tier3Slugs.has(slugInDest)) {
      failures.push(`${path}: chains through retired slug ${slugInDest}`);
    }
  }
}

if (failures.length) {
  console.error("verify-tier3-redirects failed:\n" + failures.join("\n"));
  process.exit(1);
}

console.log(
  `verify-tier3-redirects passed (${TIER3_LOCATION_REDIRECTS.length} slugs × 2 entry paths).`,
);