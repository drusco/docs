import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const siteDir = process.cwd(); // docusaurus repo root
const indexPath = resolve(siteDir, "docs/index.md");
const readmePath = resolve(siteDir, "../README.md");

// No README above the docs directory → nothing to do.
if (!existsSync(indexPath) || !existsSync(readmePath)) {
  process.exit(0);
}

const index = readFileSync(indexPath, "utf-8");
const readme = readFileSync(readmePath, "utf-8");

// Keep only the leading frontmatter block, so re-runs never duplicate content.
const frontmatter = index.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/)?.[0] ?? "";

const merged = `${frontmatter.endsWith("\n") ? frontmatter : `${frontmatter}\n`}${readme}`;

if (merged !== index) {
  writeFileSync(indexPath, merged);
}
