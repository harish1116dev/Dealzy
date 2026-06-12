import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const appDir = path.join(root, "src", "app");
const featuresDir = path.join(root, "src", "features", "pages");

/** @param {string} p */
function walk(p) {
  /** @type {string[]} */
  const out = [];
  for (const entry of fs.readdirSync(p, { withFileTypes: true })) {
    const full = path.join(p, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full));
    } else if (entry.isFile() && entry.name === "page.tsx") {
      out.push(full);
    }
  }
  return out;
}

/** @param {string} rel */
function toFeaturePath(rel) {
  const noPage = rel.replace(/[/\\]page\.tsx$/, "");
  const raw = noPage === "" ? "home" : noPage;
  const cleaned = raw
    .split(path.sep)
    .map((seg) => {
      if (!seg) return "root";
      // Convert dynamic segments to readable names.
      // e.g. [shopId] -> by-shopId
      if (seg.startsWith("[") && seg.endsWith("]")) {
        return `by-${seg.slice(1, -1)}`;
      }
      return seg;
    })
    .join(path.sep);
  return path.join(featuresDir, cleaned, "Page.tsx");
}

const pageFiles = walk(appDir);
let moved = 0;
let skipped = 0;

for (const pageFile of pageFiles) {
  const rel = path.relative(appDir, pageFile);
  const featureFile = toFeaturePath(rel);
  const source = fs.readFileSync(pageFile, "utf8");

  // Skip already-refactored files.
  if (source.includes('from "@/features/pages/') && source.includes("export default Page")) {
    skipped += 1;
    continue;
  }

  fs.mkdirSync(path.dirname(featureFile), { recursive: true });
  fs.writeFileSync(featureFile, source, "utf8");

  const featureImport = "@/features/pages/" + path.relative(featuresDir, path.dirname(featureFile)).split(path.sep).join("/");
  const wrapper = `import Page from "${featureImport}/Page";

export default Page;
`;
  fs.writeFileSync(pageFile, wrapper, "utf8");
  moved += 1;
}

console.log(JSON.stringify({ moved, skipped, total: pageFiles.length }, null, 2));

