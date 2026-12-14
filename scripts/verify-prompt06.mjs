import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const BUILD_APP = join(process.cwd(), ".next", "server", "app");

const GUIDES = [
  "container-office-cost",
  "container-office-vs-office-trailer",
  "20ft-vs-40ft-container-office",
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
  const lower = visibleText(readFileSync(file, "utf8"));
  const rel = file.replace(BUILD_APP, "").replace(/\\/g, "/");
  for (const term of BANNED) {
    if (lower.includes(term)) failures.push(`${rel}: banned "${term}"`);
  }
  const phones = lower.match(/\(\d{3}\)\s*\d{3}-\d{4}/g) ?? [];
  for (const phone of phones) {
    if (phone.replace(/\D/g, "") !== "9852512316") {
      failures.push(`${rel}: unexpected phone ${phone}`);
    }
  }
}

for (const slug of GUIDES) {
  const file = join(BUILD_APP, "resources", `${slug}.html`);
  if (!statSync(file, { throwIfNoEntry: false })?.isFile()) {
    failures.push(`/resources/${slug}: missing build output`);
    continue;
  }
  const raw = readFileSync(file, "utf8");
  const h1 = (raw.match(/<h1[\s>]/gi) ?? []).length;
  if (h1 !== 1) failures.push(`/resources/${slug}: expected 1 h1, found ${h1}`);
  if (!raw.includes('"@type":"Article"')) failures.push(`/resources/${slug}: missing Article JSON-LD`);
  if (!raw.includes('"@type":"BreadcrumbList"')) failures.push(`/resources/${slug}: missing BreadcrumbList`);
  if (!raw.includes('"@type":"FAQPage"')) failures.push(`/resources/${slug}: missing FAQPage JSON-LD`);
}

if (failures.length) {
  console.error("verify-prompt06 failed:\n" + failures.join("\n"));
  process.exit(1);
}

console.log(`verify-prompt06 passed (${GUIDES.length} buyer guides).`);