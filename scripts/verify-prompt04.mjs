import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const BUILD_APP = join(process.cwd(), ".next", "server", "app");

const BANNED_GLOBAL = [
  "warranty",
  "guarantee",
  "financing available",
  "osha",
  "shipping containers for sale",
];

const BANNED_PROJECT_ONLY = ["cp2", "plaquemines lng", "crane"];

const PROJECT_PAGES = [
  "/projects.html",
  "/projects/belle-chasse-container-office.html",
  "/projects/port-sulphur-lng-project-office.html",
  "/projects/cameron-parish-climate-storage.html",
  "/projects/houma-container-office.html",
];

function walkHtml(dir, files = []) {
  if (!statSync(dir, { throwIfNoEntry: false })?.isDirectory()) return files;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walkHtml(full, files);
    else if (name.endsWith(".html")) files.push(full);
  }
  return files;
}

function visibleTextLower(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

const failures = [];
const allHtml = walkHtml(BUILD_APP);

for (const file of allHtml) {
  const lower = visibleTextLower(readFileSync(file, "utf8"));
  for (const term of BANNED_GLOBAL) {
    if (lower.includes(term)) failures.push(`${file}: banned "${term}" in visible text`);
  }
  const rel = file.replace(BUILD_APP, "").replace(/\\/g, "/");
  const isProject =
    rel === "/projects.html" || rel.startsWith("/projects/");
  if (isProject) {
    for (const term of BANNED_PROJECT_ONLY) {
      if (lower.includes(term)) failures.push(`${rel}: banned "${term}" in visible text`);
    }
  }
}

for (const rel of PROJECT_PAGES) {
  const full = join(BUILD_APP, rel.replace(/^\//, ""));
  if (!statSync(full, { throwIfNoEntry: false })?.isFile()) {
    failures.push(`missing ${rel}`);
    continue;
  }
  const html = readFileSync(full, "utf8");
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;
  if (h1Count !== 1) failures.push(`${rel}: expected 1 h1, got ${h1Count}`);
  if (!html.includes('"@type":"Article"') && rel.includes("/projects/")) {
    failures.push(`${rel}: missing Article JSON-LD`);
  }
}

const indexHtml = readFileSync(join(BUILD_APP, "projects.html"), "utf8");
if (!indexHtml.includes('"@type":"ItemList"')) {
  failures.push("/projects: missing ItemList JSON-LD");
}

if (failures.length) {
  console.error("verify-prompt04 failed:\n" + failures.slice(0, 30).join("\n"));
  process.exit(1);
}

console.log("verify-prompt04 passed.");