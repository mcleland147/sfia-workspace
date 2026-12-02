import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";

const repository = process.env.CI_REPOSITORY || process.cwd();
const event = (process.env.CI_EVENT || "").trim();
const tree = (process.env.CI_TREE_SHA || "").trim();
const zero = /^0{40}$/;

function fail(reason) {
  console.log(`scope=unknown`);
  console.log(`reason=${reason}`);
  console.error(reason);
  process.exit(2);
}

function names(from, to) {
  try {
    const out = execFileSync(
      "git",
      ["diff", "--name-status", "--find-renames", from, to],
      { cwd: repository, encoding: "utf8" },
    );
    const paths = [];
    for (const line of out.split("\n")) {
      if (!line.trim()) continue;
      const parts = line.split("\t");
      if (parts[0].startsWith("R") || parts[0].startsWith("C")) {
        paths.push(parts[1], parts[2]);
      } else {
        paths.push(parts[1]);
      }
    }
    return paths.filter(Boolean);
  } catch {
    fail("git diff failed");
  }
}

if (!tree || zero.test(tree)) fail("tree sha missing");
let files = [];
let reason = "diff";
if (event === "pull_request") {
  const base = (process.env.CI_BASE || "").trim();
  if (!base || zero.test(base)) fail("pull request base missing");
  files = names(base, tree);
} else if (event === "push") {
  const before = (process.env.CI_BEFORE || "").trim();
  if (!before || zero.test(before)) {
    reason = "conservative-unbounded-history";
    files = ["projects/sfia-studio-next/web/package.json"];
  } else {
    files = names(before, tree);
  }
} else {
  fail("event missing");
}

let product = false;
let documentary = false;
for (const file of files) {
  if (
    file.startsWith("projects/sfia-studio-next/web/") ||
    file === ".github/workflows/sfia-studio-next-ci.yml"
  ) {
    product = true;
  } else if (file.startsWith("projects/sfia-studio-next/")) {
    documentary = true;
  }
}
const scope = product ? "product" : documentary ? "documentary" : "none";
console.log(`scope=${scope}`);
console.log(`tree=${tree}`);
console.log(`reason=${reason}`);
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `scope=${scope}\n`);
}
