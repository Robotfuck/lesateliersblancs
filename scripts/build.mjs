import { cp, mkdir, rm, readFile, writeFile, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(path.join(root, "src", "index.html"), path.join(output, "index.html"));
await cp(path.join(root, "src", "styles.css"), path.join(output, "styles.css"));
await cp(path.join(root, "src", "main.js"), path.join(output, "main.js"));
await cp(path.join(root, "src", "property.js"), path.join(output, "property.js"));
await cp(path.join(root, "public"), output, { recursive: true });
const photoSource = path.join(root, "assets", "b1");
const photoOutput = path.join(output, "images", "b1");
await mkdir(photoOutput, { recursive: true });
const photoFiles = (await readdir(photoSource)).filter((name) => /\.(jpe?g|png|webp|avif)$/i.test(name));
for (const filename of photoFiles) await cp(path.join(photoSource, filename), path.join(photoOutput, filename));
const { property } = await import("../src/property.js");
const listed = new Set(property.photos.map((photo) => path.basename(photo.src)));
if (listed.size !== photoFiles.length || photoFiles.some((name) => !listed.has(name))) {
  throw new Error("Photo gallery must include exactly all photographs in assets/b1.");
}


const productionRequested = process.argv.includes("--production");
const isBranchPreview = Boolean(process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== "main");
const production = productionRequested && !isBranchPreview;
if (production) {
  const htmlPath = path.join(output, "index.html");
  const html = (await readFile(htmlPath, "utf8")).replace('content="noindex, nofollow, noarchive"', 'content="index, follow"');
  await writeFile(htmlPath, html);
}
await writeFile(path.join(output, "robots.txt"), production
  ? "User-agent: *\nAllow: /\nSitemap: https://lesateliersblancs.com/sitemap.xml\n"
  : "User-agent: *\nDisallow: /\n");
if (production) await writeFile(path.join(output, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://lesateliersblancs.com/</loc></url></urlset>\n');
console.log(`Static site built in ${output} (${production ? "production" : "preview"})`);
