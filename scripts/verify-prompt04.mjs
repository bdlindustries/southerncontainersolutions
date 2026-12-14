import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const BUILD_APP = join(process.cwd(), ".next", "server", "app");

const BANNED_GLOBAL = [
  "warranty",
  "guarantee",
  "financing available",
  "osha",
  "shipping containers for sale",
  "crane",
];

const MONTH_NAMES = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/** Visible plant names allowed only on these built paths (suffix after BUILD_APP). */
const PLAQUEMINES_LNG_ALLOWED = new Set([
  "/projects.html",
  "/projects/port-sulphur-lng-project-office.html",
]);

const CP2_LNG_ALLOWED = new Set([
  "/projects.html",
  "/projects/cameron-parish-climate-storage.html",
  "/container-offices.html",
]);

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
  const rel = file.replace(BUILD_APP, "").replace(/\\/g, "/");

  for (const term of BANNED_GLOBAL) {
    if (lower.includes(term)) failures.push(`${rel}: banned "${term}" in visible text`);
  }

  if (lower.includes("plaquemines lng") && !PLAQUEMINES_LNG_ALLOWED.has(rel)) {
    failures.push(`${rel}: "Plaquemines LNG" not allowed on this page`);
  }

  const hasCp2 =
    lower.includes("cp2 lng") || /\bcp2\b/.test(lower);
  if (hasCp2 && !CP2_LNG_ALLOWED.has(rel)) {
    failures.push(`${rel}: CP2 plant name not allowed on this page`);
  }

  const isProjectSurface =
    rel === "/projects.html" ||
    rel.startsWith("/projects/") ||
    rel === "/container-offices.html";
  if (isProjectSurface) {
    for (const month of MONTH_NAMES) {
      const re = new RegExp(`\\b${month}\\b`);
      if (re.test(lower)) {
        failures.push(`${rel}: month name "${month}" in visible text (use year only)`);
      }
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
  console.error("verify-prompt04 failed:\n" + failures.slice(0, 40).join("\n"));
  process.exit(1);
}

console.log("verify-prompt04 passed.");