import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const siteDir = process.cwd(); // docusaurus repo root
const indexPath = resolve(siteDir, "docs/index.md");
const parentDir = resolve(siteDir, "..");

// Locate the parent README case-insensitively (README.md, readme.md, Readme.md…).
const readmeName = existsSync(parentDir)
  ? readdirSync(parentDir).find((name) => name.toLowerCase() === "readme.md")
  : undefined;
const readmePath = readmeName ? resolve(parentDir, readmeName) : undefined;

// No README above the docs directory → nothing to do.
if (!existsSync(indexPath) || !readmePath || !existsSync(readmePath)) {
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
