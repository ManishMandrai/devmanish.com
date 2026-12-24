import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const dataFile = "src/data/projectData.js";
let data = fs.readFileSync(dataFile, "utf8");
let before = 0, after = 0;

for (const [, ref] of data.matchAll(/["']((?:\.\.|\/assets)\/[^"']+\.(?:png|jpe?g))["']/gi)) {
  const src = ref.startsWith("/") ? path.join("public", ref) : path.join(path.dirname(dataFile), ref);
  if (!fs.existsSync(src)) continue;
  const out = src.replace(/\.(png|jpe?g)$/i, ".webp");
  await sharp(src).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
  before += fs.statSync(src).size;
  after += fs.statSync(out).size;
  data = data.replace(ref, ref.replace(/\.(png|jpe?g)$/i, ".webp"));
}

fs.writeFileSync(dataFile, data);
console.log(`${(before / 1e6).toFixed(2)} MB -> ${(after / 1e6).toFixed(2)} MB`);