import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { assessPng } from "../src/lib/visual-capture-integrity";

const args = process.argv.slice(2);
const viewport = args[args.indexOf("--viewport") + 1] ?? "";
const dpr = Number(args[args.indexOf("--dpr") + 1]);
const files = args.filter((arg) => arg.endsWith(".png"));
const [width, height] = viewport.split("x").map(Number);

if (!width || !height || !dpr || files.length === 0) {
  console.error("usage: visual-capture-check.ts --viewport 1680x970 --dpr 1 capture.png [repeat.png]");
  process.exit(2);
}

const meta = { viewportWidth: width, viewportHeight: height, devicePixelRatio: dpr };
const hashes = files.map((file) => createHash("sha256").update(readFileSync(file)).digest("hex"));
let failed = false;
for (const [index, file] of files.entries()) {
  const result = assessPng(readFileSync(file), meta);
  console.log(
    JSON.stringify({
      file,
      sha256: hashes[index],
      width: result.width,
      height: result.height,
      duplicateRatio: Number(result.duplicateRatio.toFixed(6)),
      reasons: result.reasons,
    }),
  );
  failed ||= !result.ok;
}
if (files.length > 1 && hashes[0] !== hashes[1]) {
  console.error("reproducibility failed");
  failed = true;
}
process.exit(failed ? 1 : 0);
