import { spawnSync } from "node:child_process";
import path from "node:path";

function repositoryRoot() {
  if (process.env.CI_SCAN_ROOT) return path.resolve(process.env.CI_SCAN_ROOT);
  const found = spawnSync("git", ["rev-parse", "--show-toplevel"], { encoding: "utf8" });
  const root = found.stdout?.trim() ?? "";
  if (found.status !== 0 || !root) {
    console.error("secret scan failed to resolve the repository root");
    process.exit(2);
  }
  return root;
}

const root = repositoryRoot();
const token = "[A-Za-z0-9]".repeat(16);
const upper = "[0-9A-Z]".repeat(16);
const pattern = [
  ["s", "k-", token].join(""),
  ["gh", "p_", token].join(""),
  ["github_", "pat_", "[A-Za-z0-9_]".repeat(16)].join(""),
  ["-----BEGIN ", "PRIVATE KEY-----"].join(""),
  ["-----BEGIN RSA ", "PRIVATE KEY-----"].join(""),
  ["-----BEGIN OPENSSH ", "PRIVATE KEY-----"].join(""),
  ["A", "KIA", upper].join(""),
].join("|");
const conflicts = "^(<<<<<<<|>>>>>>>|=======)";

function scan(expression) {
  const result = spawnSync(
    "git",
    ["grep", "-I", "-n", "-E", expression, "--",
      "projects/sfia-studio-next/web/src",
      "projects/sfia-studio-next/web/scripts/ci",
      "projects/sfia-studio-next/web/tests/continuous-integration",
      ".github/workflows/sfia-studio-next-ci.yml"],
    { cwd: root, encoding: "utf8" },
  );
  if (result.error || result.status === null) {
    console.error("secret scan failed to execute");
    process.exit(2);
  }
  if (result.status === 1) return [];
  if (result.status !== 0) {
    console.error("secret scan failed");
    process.exit(2);
  }
  return result.stdout.split("\n").filter(Boolean).map((line) => line.split(":")[0]);
}

const secrets = scan(pattern);
const markers = scan(conflicts);
if (secrets.length > 0) {
  console.error(`possible tracked credential found in ${new Set(secrets).size} file(s); value withheld`);
  process.exit(1);
}
if (markers.length > 0) {
  console.error(`conflict marker found in ${new Set(markers).size} file(s)`);
  process.exit(1);
}
console.log("secret_scan=pass");
