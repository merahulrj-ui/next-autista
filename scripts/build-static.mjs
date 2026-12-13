import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "classic");
const DIST = path.join(ROOT, "dist");

if (fs.existsSync(DIST)) {
  fs.rmSync(DIST, { recursive: true, force: true });
}
fs.cpSync(SRC, DIST, { recursive: true });
console.log("Static classic Italian site copied to dist/");
