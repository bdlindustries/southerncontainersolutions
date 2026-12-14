import { writeFileSync } from "node:fs";
import { TIER3_LOCATION_REDIRECTS } from "../src/lib/tier3LocationConsolidation.ts";

let out = "# Tier 3 — one-hop /service-areas and root URLs (generated; do not edit by hand)\n\n";

for (const { slug, destination } of TIER3_LOCATION_REDIRECTS) {
  for (const from of [
    `/service-areas/${slug}`,
    `/service-areas/${slug}.html`,
    `/${slug}`,
  ]) {
    out += `[[redirects]]\n  from = "${from}"\n  to = "${destination}"\n  status = 301\n  force = true\n\n`;
  }
}

writeFileSync(new URL("../netlify-tier3-redirects.toml", import.meta.url), out);
console.log(`Wrote ${TIER3_LOCATION_REDIRECTS.length * 3} Netlify redirects to netlify-tier3-redirects.toml`);