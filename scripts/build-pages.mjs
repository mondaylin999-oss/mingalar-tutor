import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const docsDir = path.join(root, "docs");
const assetsDir = path.join(docsDir, "assets");

const build = spawnSync("npx", ["vite", "build", "--base", "./"], {
  cwd: root,
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

if (!existsSync(path.join(docsDir, "static-api.js"))) {
  throw new Error("docs/static-api.js is missing; the GitHub Pages demo needs the in-browser API.");
}
if (!existsSync(path.join(docsDir, ".nojekyll"))) {
  throw new Error("docs/.nojekyll is missing.");
}

mkdirSync(docsDir, { recursive: true });
rmSync(assetsDir, { recursive: true, force: true });
cpSync(path.join(distDir, "assets"), assetsDir, { recursive: true });
cpSync(path.join(distDir, "fonts"), path.join(docsDir, "fonts"), { recursive: true });

let html = readFileSync(path.join(distDir, "index.html"), "utf8");
if (!html.includes("static-api.js")) {
  html = html.replace(
    /<script type="module"/,
    '<script src="./static-api.js"></script>\n    <script type="module"',
  );
}
writeFileSync(path.join(docsDir, "index.html"), html);
