/**
 * Convert large location/delivery JPEGs to WebP (max width 1600, quality 75).
 */
import { readdirSync, statSync, existsSync } from "node:fs";
import { join, parse, extname } from "node:path";
import sharp from "sharp";

const ROOT = join(process.cwd(), "public");
const SCAN_DIRS = [
  join(ROOT, "City-Pages-Pics"),
  join(ROOT, "deliveries"),
];

const MIN_BYTES = 300 * 1024;
const MAX_WIDTH = 1600;
const QUALITY = 75;

function walk(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

const exts = new Set([".jpg", ".jpeg", ".png"]);
const converted = [];

for (const baseDir of SCAN_DIRS) {
  for (const file of walk(baseDir)) {
    const ext = extname(file).toLowerCase();
    if (!exts.has(ext)) continue;
    const size = statSync(file).size;
    if (size < MIN_BYTES) continue;

    const { dir, name, name: base } = parse(file);
    const out = join(dir, `${base}.webp`);
    const meta = await sharp(file)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(out);

    converted.push({
      from: file.replace(ROOT, "").replace(/\\/g, "/"),
      to: out.replace(ROOT, "").replace(/\\/g, "/"),
      before: size,
      after: statSync(out).size,
      width: meta.width,
      height: meta.height,
    });
  }
}

console.log(JSON.stringify(converted, null, 2));