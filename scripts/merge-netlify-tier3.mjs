import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const main = readFileSync(join(root, "netlify.toml"), "utf8");
const tier3 = readFileSync(join(root, "netlify-tier3-redirects.toml"), "utf8");
const marker = "# Legacy service-areas → clean /locations structure";

if (!main.includes(marker)) {
  console.error("marker not found");
  process.exit(1);
}
if (main.includes("# Tier 3 — one-hop /service-areas and root URLs")) {
  console.log("netlify.toml already merged");
  process.exit(0);
}

const merged = main.replace(marker, `${tier3}\n${marker}`);
writeFileSync(join(root, "netlify.toml"), merged);
console.log("Merged tier3 redirects into netlify.toml");