import { describe, expect, it } from "vitest";
import {
  classifyPublicationPath,
  normalizeGitReadPath,
  normalizePublicationPath,
} from "@/domains/integrations/path-policy";

describe("path-policy — valid Git path, no documentary zone", () => {
  it("allows atlas, root README, source and workflows", () => {
    for (const path of [
      "docs/spec.md",
      "README.md",
      "atlas/architecture/dossier-architecture-fonctionnelle/v2.md",
      "src/app/page.tsx",
      ".github/workflows/ci.yml",
      "notes-at-root.md",
    ]) {
      const r = classifyPublicationPath(path);
      expect(r.allowed, path).toBe(true);
      expect(r.reason).toBe("GIT_PATH_VALID");
      expect(r.normalizedPath).toBe(path);
    }
  });

  it("denies adversarial traversal and encodings", () => {
    expect(classifyPublicationPath("docs/../src/secret.md").allowed).toBe(false);
    expect(classifyPublicationPath("docs/%2e%2e/src/secret.md").allowed).toBe(false);
    expect(classifyPublicationPath("docs/x/../../.github/workflows/x.md").allowed).toBe(false);
    expect(normalizePublicationPath("/abs/docs/a.md").allowed).toBe(false);
    expect(normalizePublicationPath("docs\\secret.md").allowed).toBe(false);
    expect(normalizePublicationPath("docs/\0x.md").allowed).toBe(false);
  });

  it("denies secret-like names without imposing a file-type policy", () => {
    expect(classifyPublicationPath("docs/secret-notes.md").allowed).toBe(false);
    expect(classifyPublicationPath("docs/.env.local.md").allowed).toBe(false);
    expect(classifyPublicationPath("config/production.env").allowed).toBe(false);
    expect(classifyPublicationPath(".git/config").allowed).toBe(false);
    expect(classifyPublicationPath("README.md").allowed).toBe(true);
    expect(classifyPublicationPath("src/README.md").allowed).toBe(true);
  });
});

describe("normalizeGitReadPath — read contract (B1)", () => {
  it("allows empty root", () => {
    expect(normalizeGitReadPath("").allowed).toBe(true);
    expect(normalizeGitReadPath("").normalizedPath).toBe("");
    expect(normalizeGitReadPath(null).normalizedPath).toBe("");
  });

  it("rejects traversal and encoded segments without calling providers", () => {
    expect(normalizeGitReadPath("../secret").allowed).toBe(false);
    expect(normalizeGitReadPath("a/../../b").allowed).toBe(false);
    expect(normalizeGitReadPath("%2e%2e/x").allowed).toBe(false);
    expect(normalizeGitReadPath("docs\\x").allowed).toBe(false);
    expect(normalizeGitReadPath("/abs/path").allowed).toBe(false);
  });

  it("normalizes relative documentary paths for read", () => {
    const r = normalizeGitReadPath("docs/spec.md");
    expect(r.allowed).toBe(true);
    expect(r.normalizedPath).toBe("docs/spec.md");
  });
});
