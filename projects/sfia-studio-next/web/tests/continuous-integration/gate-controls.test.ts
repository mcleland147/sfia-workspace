import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const scripts = join(import.meta.dirname, "../../scripts/ci");
const gitEnv = {
  ...process.env,
  GIT_AUTHOR_NAME: "ci",
  GIT_AUTHOR_EMAIL: "ci@example.invalid",
  GIT_COMMITTER_NAME: "ci",
  GIT_COMMITTER_EMAIL: "ci@example.invalid",
};

function git(repo: string, args: string[]) {
  execFileSync("git", ["-C", repo, ...args], { env: gitEnv });
}

function repoWith(file: string, body: string) {
  const repo = mkdtempSync(join(tmpdir(), "sfia-ci-scope-"));
  mkdirSync(join(repo, "projects/sfia-studio-next/web"), { recursive: true });
  mkdirSync(join(repo, ".github/workflows"), { recursive: true });
  writeFileSync(join(repo, "projects/sfia-studio-next/web/keep.txt"), "base\n");
  git(repo, ["init", "-b", "main"]);
  git(repo, ["add", "."]);
  git(repo, ["commit", "-m", "base"]);
  const base = execFileSync("git", ["-C", repo, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  mkdirSync(join(repo, file, ".."), { recursive: true });
  writeFileSync(join(repo, file), body);
  git(repo, ["add", "."]);
  git(repo, ["commit", "-m", "change"]);
  const tree = execFileSync("git", ["-C", repo, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  return { repo, base, tree };
}

function classify(env: Record<string, string>) {
  return execFileSync("node", [join(scripts, "classify-scope.mjs")], {
    env: { ...process.env, ...env },
    encoding: "utf8",
  });
}

describe("change detection and required gate", () => {
  it("classifies a product file as product", () => {
    const { repo, base, tree } = repoWith("projects/sfia-studio-next/web/keep.txt", "changed\n");
    const out = classify({
      CI_EVENT: "pull_request",
      CI_BASE: base,
      CI_TREE_SHA: tree,
      CI_REPOSITORY: repo,
    });
    expect(out).toContain("scope=product");
    expect(out).toContain(`tree=${tree}`);
  });

  it("classifies a documentary file without claiming a product pass", () => {
    const { repo, base, tree } = repoWith("projects/sfia-studio-next/construction/note.md", "note\n");
    const out = classify({
      CI_EVENT: "pull_request",
      CI_BASE: base,
      CI_TREE_SHA: tree,
      CI_REPOSITORY: repo,
    });
    expect(out).toContain("scope=documentary");
    const gate = execFileSync("node", [join(scripts, "aggregate-gate.mjs")], {
      env: {
        ...process.env,
        CI_SCOPE: "documentary",
        CI_DETECT: "success",
        CI_TECHNICAL: "skipped",
        CI_INTEGRITY: "skipped",
        CI_BROWSER: "skipped",
      },
      encoding: "utf8",
    });
    expect(gate).toContain("NOT APPLICABLE");
    expect(gate).not.toContain("PRODUCT INTEGRITY CONTROLS PASSED");
  });

  it("fails closed when git history cannot be read", () => {
    const { repo, tree } = repoWith("projects/sfia-studio-next/web/keep.txt", "changed\n");
    expect(() =>
      classify({
        CI_EVENT: "pull_request",
        CI_BASE: "a".repeat(40),
        CI_TREE_SHA: tree,
        CI_REPOSITORY: repo,
      }),
    ).toThrow();
  });

  it("treats a missing push parent as a product validation", () => {
    const { repo, tree } = repoWith("README.md", "outside\n");
    const out = classify({
      CI_EVENT: "push",
      CI_BEFORE: "0".repeat(40),
      CI_TREE_SHA: tree,
      CI_REPOSITORY: repo,
    });
    expect(out).toContain("scope=product");
    expect(out).toContain("reason=conservative-unbounded-history");
  });

  it("rejects a failed, cancelled, skipped or unknown required control", () => {
    for (const result of ["failure", "cancelled", "skipped", ""]) {
      expect(() =>
        execFileSync("node", [join(scripts, "aggregate-gate.mjs")], {
          env: {
            ...process.env,
            CI_SCOPE: "product",
            CI_DETECT: "success",
            CI_TECHNICAL: result,
            CI_INTEGRITY: "success",
            CI_BROWSER: "success",
          },
          encoding: "utf8",
        }),
      ).toThrow();
    }
  });
});

describe("secret scan", () => {
  it("accepts the candidate workflow and reports a synthetic credential without its value", () => {
    const clean = execFileSync("node", [join(scripts, "secret-scan.mjs")], { encoding: "utf8" });
    expect(clean).toContain("secret_scan=pass");
    const repo = mkdtempSync(join(tmpdir(), "sfia-ci-secret-"));
    mkdirSync(join(repo, "projects/sfia-studio-next"), { recursive: true });
    mkdirSync(join(repo, ".github/workflows"), { recursive: true });
    const token = ["gh", "p_", "SYNTHETICONLY1234"].join("");
    mkdirSync(join(repo, "projects/sfia-studio-next/web/src"), { recursive: true });
    writeFileSync(join(repo, "projects/sfia-studio-next/web/src/fixture.txt"), `${token}\n`);
    writeFileSync(join(repo, ".github/workflows/sfia-studio-next-ci.yml"), "name: ci\n");
    git(repo, ["init", "-b", "main"]);
    git(repo, ["add", "."]);
    git(repo, ["commit", "-m", "fixture"]);
    let stderr = "";
    try {
      execFileSync("node", [join(scripts, "secret-scan.mjs")], {
        env: { ...process.env, CI_SCAN_ROOT: repo },
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
      throw new Error("scan should have failed");
    } catch (error) {
      stderr = String((error as { stderr?: string }).stderr ?? "");
    }
    expect(stderr).toContain("value withheld");
    expect(stderr).not.toContain(token);
    const outside = mkdtempSync(join(tmpdir(), "sfia-ci-not-a-repo-"));
    let failed = false;
    try {
      execFileSync("node", [join(scripts, "secret-scan.mjs")], {
        env: { ...process.env, CI_SCAN_ROOT: outside },
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
    } catch (error) {
      failed = true;
      const text = String((error as { stderr?: string; stdout?: string }).stdout ?? "");
      expect(text).not.toContain("secret_scan=pass");
    }
    expect(failed).toBe(true);
  });
});
