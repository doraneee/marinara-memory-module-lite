// Builds the Marinara personal extension (deliverable/) from web/src.
import * as esbuild from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "deliverable");
const minify = !process.argv.includes("--dev");
const runtime = readFileSync(join(here, "..", "memory-module", "marinara-memory-runtime.cjs"), "utf8");
// Where this repository lives (install.sh's default), for the server update command shown in the library
const installer = readFileSync(join(here, "..", "install.sh"), "utf8");
const repo = /REPO="\$\{MEMORY_MODULE_REPO:-([^}"]+)\}"/.exec(installer)?.[1] ?? "";
const repoKnown = /^[\w.-]+\/[\w.-]+$/.test(repo) && repo !== "OWNER/REPO" ? repo : "";
const version = /const VERSION = '([^']+)'/.exec(runtime)?.[1];
if (!version) throw new Error("no VERSION in memory-module/marinara-memory-runtime.cjs");
const result = await esbuild.build({
  entryPoints: [join(here, "web/src/main.tsx")],
  bundle: true,
  format: "iife",
  target: "es2020",
  minify,
  write: false,
  jsx: "automatic",
  jsxImportSource: "preact",
  loader: { ".css": "text" },
  legalComments: "none",
  logLevel: "warning",
  define: { __VERSION__: JSON.stringify(version), __REPO__: JSON.stringify(repoKnown) },
  nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(":") : [],
});
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "extension.js"), result.outputFiles[0].text);
console.log("extension.js", result.outputFiles[0].text.length);
